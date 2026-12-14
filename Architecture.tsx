import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, Float, RoundedBox } from '@react-three/drei';
import { Suspense, useRef } from 'react';
import type { Group } from 'three';

function Sculpture() {
  const group = useRef<Group>(null);
  useFrame((state, delta) => {
    if (group.current) {
      group.current.rotation.y += delta * 0.075;
      group.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.22) * 0.035;
    }
  });
  return (
    <group ref={group} position={[0, -0.08, 0]}>
      <Float speed={1.1} rotationIntensity={0.08} floatIntensity={0.18}>
        <RoundedBox args={[1.55, 2.3, 0.18]} radius={0.055} smoothness={5} position={[0.1, 0.05, 0]}>
          <meshStandardMaterial color="#d8d0bf" metalness={0.22} roughness={0.34} />
        </RoundedBox>
        <RoundedBox args={[1.08, 1.76, 0.22]} radius={0.035} smoothness={5} position={[0.1, 0.02, 0.16]}>
          <meshStandardMaterial color="#294b3f" metalness={0.25} roughness={0.3} />
        </RoundedBox>
        <mesh position={[0.1, 0.02, 0.29]}>
          <boxGeometry args={[0.82, 1.48, 0.035]} />
          <meshStandardMaterial color="#b8a078" metalness={0.45} roughness={0.3} />
        </mesh>
        <RoundedBox args={[0.24, 2.65, 0.24]} radius={0.025} smoothness={4} position={[-0.94, 0.02, -0.08]}>
          <meshStandardMaterial color="#eee9dd" metalness={0.12} roughness={0.38} />
        </RoundedBox>
        <RoundedBox args={[1.95, 0.18, 0.25]} radius={0.035} smoothness={4} position={[0.02, -1.22, 0.04]}>
          <meshStandardMaterial color="#a88d60" metalness={0.48} roughness={0.28} />
        </RoundedBox>
      </Float>
    </group>
  );
}

export default function Architecture() {
  return (
    <div className="architecture-canvas" aria-label="Abstract architectural sculpture in deep green and warm stone">
      <Canvas camera={{ position: [0, 0, 5.2], fov: 35 }} dpr={[1, 1.5]} gl={{ alpha: true, antialias: true }}>
        <ambientLight intensity={1.25} />
        <directionalLight position={[4, 5, 5]} intensity={2.2} color="#fff0d4" />
        <pointLight position={[-3, -2, 2]} intensity={1.1} color="#9eb7a7" />
        <Suspense fallback={null}><Sculpture /><Environment preset="studio" /></Suspense>
      </Canvas>
    </div>
  );
}
