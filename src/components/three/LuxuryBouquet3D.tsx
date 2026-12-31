import React, { useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { createRoseLeafGeometry } from '../../utils/roseGeometry';
import { getRoseTextures } from '../../utils/roseTextures';
import { ProceduralRose } from './ProceduralRose';

interface LuxuryBouquet3DProps {
  detail: 'high' | 'medium';
  reducedMotion: boolean;
  isGivingGift: boolean;
}

interface BouquetRoseSpec {
  position: [number, number, number];
  rotation: [number, number, number];
  scale: number;
  outer: string;
  inner: string;
}

export const LuxuryBouquet3D: React.FC<LuxuryBouquet3DProps> = ({
  detail,
  reducedMotion,
  isGivingGift,
}) => {
  const rootRef = useRef<THREE.Group>(null);
  const dragAngleRef = useRef<{ target: number; current: number; dragging: boolean; lastX: number }>({
    target: 0,
    current: 0,
    dragging: false,
    lastX: 0,
  });

  const { pointer } = useThree();
  const leafGeo = useMemo(() => createRoseLeafGeometry(), []);
  const textures = useMemo(() => getRoseTextures(), []);

  React.useEffect(() => {
    return () => {
      leafGeo.dispose();
    };
  }, [leafGeo]);

  // Hand-arranged dome of 13 luxury roses in royal crimson, soft rose pink, and warm ivory
  const roses = useMemo<BouquetRoseSpec[]>(
    () => [
      // Center crown
      { position: [0, 0.96, 0.08], rotation: [0.3, 0, 0], scale: 1.0, outer: '#A6193C', inner: '#4A081A' },

      // Inner ring (5 alternating roses)
      { position: [-0.66, 0.78, 0.34], rotation: [0.46, 0.32, 0.28], scale: 0.88, outer: '#E8B4C2', inner: '#A8526C' },
      { position: [0.68, 0.76, 0.3], rotation: [0.44, -0.32, -0.28], scale: 0.88, outer: '#FFF5E8', inner: '#DFBEA8' },
      { position: [0, 0.64, 0.74], rotation: [0.68, 0, 0], scale: 0.9, outer: '#B81B43', inner: '#4E091C' },
      { position: [-0.52, 0.86, -0.44], rotation: [0.18, 0.4, 0.22], scale: 0.84, outer: '#FFF5E8', inner: '#E0C0AC' },
      { position: [0.54, 0.88, -0.42], rotation: [0.18, -0.4, -0.22], scale: 0.84, outer: '#E8B4C2', inner: '#A8526C' },

      // Outer collar ring (7 roses framing silhouette)
      { position: [-1.1, 0.48, -0.05], rotation: [0.4, 0.62, 0.56], scale: 0.82, outer: '#A6193C', inner: '#490719' },
      { position: [1.1, 0.48, -0.06], rotation: [0.42, -0.62, -0.56], scale: 0.82, outer: '#A6193C', inner: '#490719' },
      { position: [-0.82, 0.38, 0.74], rotation: [0.76, 0.42, 0.36], scale: 0.8, outer: '#FFF5E8', inner: '#DCB7A1' },
      { position: [0.82, 0.38, 0.72], rotation: [0.76, -0.42, -0.36], scale: 0.8, outer: '#E8B4C2', inner: '#A34A65' },
      { position: [0, 0.92, -0.78], rotation: [-0.1, 0, 0], scale: 0.82, outer: '#A6193C', inner: '#490719' },
      { position: [-0.36, 0.34, 1.02], rotation: [0.92, 0.2, 0.14], scale: 0.76, outer: '#E8B4C2', inner: '#AD5772' },
      { position: [0.38, 0.34, 1.0], rotation: [0.92, -0.2, -0.14], scale: 0.76, outer: '#FFF5E8', inner: '#E2C3AF' },
    ],
    [],
  );

  // Surrounding greenery leaf angles
  const foliageAngles = useMemo(
    () => Array.from({ length: 14 }, (_, i) => (i / 14) * Math.PI * 2),
    [],
  );

  useFrame(({ clock }, rawDelta) => {
    if (!rootRef.current) return;
    const delta = Math.min(rawDelta, 0.05);
    const t = clock.getElapsedTime();

    if (!dragAngleRef.current.dragging && !reducedMotion) {
      dragAngleRef.current.target += delta * 0.16;
    }

    dragAngleRef.current.current = THREE.MathUtils.lerp(
      dragAngleRef.current.current,
      dragAngleRef.current.target,
      1 - Math.exp(-5 * delta),
    );

    const parallaxX = reducedMotion ? 0 : pointer.y * 0.12;
    const parallaxY = reducedMotion ? 0 : pointer.x * 0.16;

    rootRef.current.rotation.y = dragAngleRef.current.current + parallaxY;
    rootRef.current.rotation.x = 0.08 + parallaxX;

    // Subtle lift when offering the bouquet to Mom
    const targetY = isGivingGift ? 0.56 : 0.08 + (reducedMotion ? 0 : Math.sin(t * 0.85) * 0.05);
    rootRef.current.position.y = THREE.MathUtils.lerp(
      rootRef.current.position.y,
      targetY,
      1 - Math.exp(-2.8 * delta),
    );
  });

  return (
    <group
      ref={rootRef}
      position={[0, -0.28, 0]}
      onPointerDown={(e) => {
        e.stopPropagation();
        dragAngleRef.current.dragging = true;
        dragAngleRef.current.lastX = e.clientX;
      }}
      onPointerUp={() => {
        dragAngleRef.current.dragging = false;
      }}
      onPointerLeave={() => {
        dragAngleRef.current.dragging = false;
      }}
      onPointerMove={(e) => {
        if (!dragAngleRef.current.dragging) return;
        const dx = e.clientX - dragAngleRef.current.lastX;
        dragAngleRef.current.lastX = e.clientX;
        dragAngleRef.current.target += dx * 0.012;
      }}
    >
      {/* Opulent arrangement of 13 multi-tone sculpted roses */}
      {roses.map((r, i) => (
        <ProceduralRose
          key={i}
          position={r.position}
          rotation={r.rotation}
          scale={r.scale}
          outerColor={r.outer}
          innerColor={r.inner}
          bloomProgress={isGivingGift ? 1.0 : 0.94}
          animateBloomFrom={0.45}
          petalCount={detail === 'high' ? 22 : 17}
          detail={detail}
          showStem={false}
          showLeaves={false}
          swayOffset={i * 0.45}
          reducedMotion={reducedMotion}
          glowIntensity={i === 0 ? 0.22 : 0.08}
        />
      ))}

      {/* Delicate outer foliage collar framing the base of the bouquet */}
      <group position={[0, 0.08, 0]}>
        {foliageAngles.map((angle, idx) => (
          <group key={idx} rotation={[0, angle, 0]}>
            <mesh
              geometry={leafGeo}
              position={[0, 0, 1.32]}
              rotation={[1.18, 0, idx % 2 === 0 ? 0.14 : -0.14]}
              scale={1.25}
            >
              <meshPhysicalMaterial
                map={textures.leafColor}
                bumpMap={textures.leafBump}
                bumpScale={0.016}
                roughness={0.54}
                metalness={0.04}
                side={THREE.DoubleSide}
              />
            </mesh>
          </group>
        ))}
      </group>

      {/* Inner warm ivory pleated paper cone lining */}
      <mesh position={[0, -0.52, 0]} rotation={[Math.PI, 0, 0]}>
        <coneGeometry args={[1.48, 1.85, 28, 1, true]} />
        <meshPhysicalMaterial
          color="#F3E5D3"
          roughness={0.78}
          metalness={0.02}
          sheen={0.3}
          sheenColor="#FFF5E8"
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Outer luxury deep-burgundy haute-couture wrap */}
      <mesh position={[0, -0.68, 0]} rotation={[Math.PI, 0, 0]}>
        <coneGeometry args={[1.38, 1.8, 22, 1, true]} />
        <meshPhysicalMaterial
          color="#3A0D1D"
          roughness={0.68}
          metalness={0.08}
          sheen={0.65}
          sheenColor="#D4B483"
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Subtle gold trim rim around outer wrapping */}
      <mesh position={[0, 0.22, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.38, 0.018, 10, 48]} />
        <meshStandardMaterial color="#D4B483" metalness={0.82} roughness={0.28} />
      </mesh>

      {/* Lower stem handle base */}
      <mesh position={[0, -1.68, 0]} rotation={[Math.PI, 0, 0]}>
        <coneGeometry args={[0.38, 0.9, 18]} />
        <meshPhysicalMaterial color="#2D0A16" roughness={0.72} metalness={0.06} />
      </mesh>

      {/* Champagne-gold satin ribbon waist collar */}
      <mesh position={[0, -1.16, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.47, 0.075, 16, 36]} />
        <meshPhysicalMaterial
          color="#D4B483"
          metalness={0.55}
          roughness={0.24}
          clearcoat={0.6}
          sheen={0.8}
          sheenColor="#FFF5E8"
        />
      </mesh>

      {/* Sculptural satin bow loops (front face) */}
      <group position={[0, -1.14, 0.54]}>
        {/* Center knot */}
        <mesh scale={[1.15, 0.9, 0.85]}>
          <sphereGeometry args={[0.095, 16, 16]} />
          <meshPhysicalMaterial color="#E0C08F" metalness={0.62} roughness={0.22} />
        </mesh>
        {/* Left loop */}
        <mesh position={[-0.22, 0.06, -0.02]} rotation={[0.18, 0.35, 0.28]} scale={[1.25, 0.72, 0.5]}>
          <torusGeometry args={[0.16, 0.055, 12, 24]} />
          <meshPhysicalMaterial color="#D4B483" metalness={0.58} roughness={0.24} sheen={0.7} />
        </mesh>
        {/* Right loop */}
        <mesh position={[0.22, 0.06, -0.02]} rotation={[0.18, -0.35, -0.28]} scale={[1.25, 0.72, 0.5]}>
          <torusGeometry args={[0.16, 0.055, 12, 24]} />
          <meshPhysicalMaterial color="#D4B483" metalness={0.58} roughness={0.24} sheen={0.7} />
        </mesh>
        {/* Draped ribbon tails */}
        <mesh position={[-0.14, -0.34, 0.02]} rotation={[0.08, 0, -0.24]}>
          <boxGeometry args={[0.09, 0.62, 0.018]} />
          <meshPhysicalMaterial color="#D4B483" metalness={0.55} roughness={0.26} />
        </mesh>
        <mesh position={[0.14, -0.36, 0.02]} rotation={[0.08, 0, 0.22]}>
          <boxGeometry args={[0.09, 0.66, 0.018]} />
          <meshPhysicalMaterial color="#D4B483" metalness={0.55} roughness={0.26} />
        </mesh>
      </group>
    </group>
  );
};
