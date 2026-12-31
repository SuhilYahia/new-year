import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { getRoseTextures } from '../../utils/roseTextures';

interface ButterflyProps {
  center: [number, number, number];
  radiusX?: number;
  radiusZ?: number;
  speed?: number;
  phase?: number;
  reducedMotion?: boolean;
}

const SingleButterfly: React.FC<ButterflyProps> = ({
  center,
  radiusX = 1.6,
  radiusZ = 1.2,
  speed = 0.42,
  phase = 0,
  reducedMotion = false,
}) => {
  const groupRef = useRef<THREE.Group>(null);
  const leftWingRef = useRef<THREE.Mesh>(null);
  const rightWingRef = useRef<THREE.Mesh>(null);
  const textures = useMemo(() => getRoseTextures(), []);

  useFrame(({ clock }) => {
    if (!groupRef.current) return;
    const t = clock.getElapsedTime() * (reducedMotion ? 0.15 : speed) + phase;

    const x = center[0] + Math.cos(t) * radiusX;
    const z = center[2] + Math.sin(t * 0.9) * radiusZ;
    const y = center[1] + Math.sin(t * 2.1) * 0.34;

    // Gentle forward heading tangent
    const dx = -Math.sin(t) * radiusX;
    const dz = Math.cos(t * 0.9) * radiusZ * 0.9;

    groupRef.current.position.set(x, y, z);
    groupRef.current.rotation.y = Math.atan2(dx, dz);
    groupRef.current.rotation.x = 0.25 + Math.cos(t * 2.1) * 0.1;

    const flap = Math.sin(clock.getElapsedTime() * (reducedMotion ? 2.5 : 11.5) + phase * 3) * 0.85;
    if (leftWingRef.current) leftWingRef.current.rotation.y = flap;
    if (rightWingRef.current) rightWingRef.current.rotation.y = -flap;
  });

  return (
    <group ref={groupRef} scale={0.19}>
      {/* Delicate golden body */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <capsuleGeometry args={[0.06, 0.45, 4, 6]} />
        <meshStandardMaterial color="#D4B483" emissive="#D4B483" emissiveIntensity={0.45} />
      </mesh>
      {/* Left wing */}
      <mesh ref={leftWingRef} position={[0.35, 0.02, 0]} rotation={[-Math.PI / 2, 0, 0.15]}>
        <planeGeometry args={[0.72, 0.92]} />
        <meshBasicMaterial
          map={textures.butterflyWing}
          transparent
          opacity={0.82}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
          side={THREE.DoubleSide}
        />
      </mesh>
      {/* Right wing */}
      <mesh ref={rightWingRef} position={[-0.35, 0.02, 0]} rotation={[-Math.PI / 2, 0, -0.15]}>
        <planeGeometry args={[0.72, 0.92]} />
        <meshBasicMaterial
          map={textures.butterflyWing}
          transparent
          opacity={0.82}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
          side={THREE.DoubleSide}
        />
      </mesh>
    </group>
  );
};

export const ButterfliesCluster: React.FC<{ count: number; reducedMotion?: boolean }> = ({
  count,
  reducedMotion = false,
}) => {
  const specs = useMemo(
    () => [
      { center: [-1.4, 1.35, -0.4] as [number, number, number], radiusX: 1.5, radiusZ: 1.0, speed: 0.45, phase: 0.0 },
      { center: [1.5, 1.55, -0.8] as [number, number, number], radiusX: 1.3, radiusZ: 1.1, speed: 0.38, phase: 2.2 },
      { center: [0.2, 1.15, 0.4] as [number, number, number], radiusX: 1.9, radiusZ: 1.25, speed: 0.34, phase: 4.1 },
      { center: [-0.8, 1.85, -1.6] as [number, number, number], radiusX: 1.4, radiusZ: 0.9, speed: 0.48, phase: 5.5 },
    ],
    [],
  );

  return (
    <group>
      {specs.slice(0, count).map((spec, idx) => (
        <SingleButterfly key={idx} {...spec} reducedMotion={reducedMotion} />
      ))}
    </group>
  );
};
