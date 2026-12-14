const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function reply(res, status, payload) {
  res.status(status).setHeader('Content-Type', 'application/json; charset=utf-8').end(JSON.stringify(payload));
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return reply(res, 405, { error: 'Method not allowed.' });
  }

  const origin = req.headers.origin;
  const host = req.headers.host;
  if (origin && host) {
    try {
      if (new URL(origin).host !== host) return reply(res, 403, { error: 'This request could not be verified.' });
    } catch {
      return reply(res, 403, { error: 'This request could not be verified.' });
    }
  }

  const body = typeof req.body === 'object' && req.body !== null ? req.body : {};
  if (typeof body.website === 'string' && body.website.trim()) {
    return reply(res, 200, { ok: true });
  }

  const name = String(body.name || '').trim().slice(0, 90);
  const email = String(body.email || '').trim().slice(0, 160);
  const company = String(body.company || '').trim().slice(0, 120);
  const phone = String(body.phone || '').trim().slice(0, 30);
  const businessType = String(body.businessType || '').trim().slice(0, 100);
  const goals = String(body.goals || '').trim().slice(0, 2000);

  if (name.length < 2 || !EMAIL_RE.test(email) || !businessType) {
    return reply(res, 400, { error: 'Please check your name, email and business type.' });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.LEADS_TO_EMAIL;
  const from = process.env.LEADS_FROM_EMAIL || 'Northstar Website <onboarding@resend.dev>';
  if (!apiKey || !to) {
    return reply(res, 503, { error: 'The enquiry form is not configured yet. Please contact the website owner.' });
  }

  const safe = (value) => value.replace(/[<>]/g, '');
  const text = [
    'New property growth enquiry',
    '',
    `Name: ${safe(name)}`,
    `Email: ${safe(email)}`,
    `Company: ${safe(company || 'Not provided')}`,
    `Phone: ${safe(phone || 'Not provided')}`,
    `Business type: ${safe(businessType)}`,
    '',
    'Goals / context:',
    safe(goals || 'Not provided'),
  ].join('\n');

  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ from, to: [to], reply_to: email, subject: `New website enquiry — ${name}`, text }),
      signal: AbortSignal.timeout(8000),
    });
    if (!response.ok) {
      const detail = await response.text();
      console.error('Lead email provider returned an error:', response.status, detail.slice(0, 500));
      return reply(res, 502, { error: 'We couldn’t deliver your enquiry just now. Please try again later.' });
    }
    return reply(res, 200, { ok: true });
  } catch (error) {
    console.error('Lead delivery failed:', error);
    return reply(res, 502, { error: 'We couldn’t deliver your enquiry just now. Please try again later.' });
  }
}
