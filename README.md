# Northstar — Property Growth

A polished, responsive lead-generation website for a real estate growth and sales agency. Built with React, TypeScript, Vite, Framer Motion, React Three Fiber and Lucide icons. The visual system uses warm stone, deep evergreen and muted brass—no purple.

## Included

- Responsive, conversion-focused landing page with clear service positioning and calls to action.
- Lightweight interactive 3D architectural hero illustration (React Three Fiber).
- Services, process, pipeline illustration, FAQ and lead capture sections.
- Accessible navigation, form labels, keyboard focus states, reduced-motion support and semantic landmarks.
- Server-side lead validation and email notification endpoint (`/api/leads`) using Resend.
- Security headers, environment-variable template and Vercel configuration.

## Run locally

Requires Node.js 20 or newer.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (usually `http://localhost:5173`). The page itself works locally. The `/api/leads` endpoint runs on Vercel; to test form delivery locally, run the Vercel development server (`npx vercel dev`) after configuring the environment variables below.

## Configure lead delivery

1. Create a Resend account and verify a sending domain: https://resend.com
2. Copy `.env.example` to `.env.local`.
3. Set:
   - `RESEND_API_KEY` — private Resend API key.
   - `LEADS_TO_EMAIL` — inbox that should receive enquiries.
   - `LEADS_FROM_EMAIL` — sender address on a domain verified in Resend. The default Resend onboarding sender is for initial testing only.
4. Add the same variables to the Vercel project under **Settings → Environment Variables**.
5. Redeploy after setting the variables.

The form intentionally reports a configuration error until the email integration is configured; it does not pretend to save a lead when no delivery service is connected.

## Deploy to Vercel

1. Import this GitHub repository into Vercel.
2. Framework preset: **Vite**. Build command: `npm run build`. Output directory: `dist`.
3. Add the three environment variables above.
4. Deploy. Vercel will serve the static Vite build and the `/api/leads` serverless function.

## Before launch

- Confirm that **Northstar** is the final agency name and replace the logo/metadata if needed.
- Update the sender domain and lead destination email.
- Replace the footer's concept disclaimer once the operating business identity and legal details are final.
- Add a privacy policy that matches the business's actual data retention and contact practices before collecting live customer information.
- Connect analytics only if required and publish an appropriate consent/privacy notice.

## Quality checks

```bash
npm run typecheck
npm run build
```

The site does not claim guaranteed lead volume or sales outcomes. All performance claims should be replaced only with verified client results.
