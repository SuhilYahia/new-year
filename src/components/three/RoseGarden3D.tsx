import React, { useMemo, useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { GARDEN_ROSES } from '../../config/experienceConfig';
import { VOLUMETRIC_RAY_FRAGMENT, VOLUMETRIC_RAY_VERTEX } from '../../shaders/atmosphericShaders';
import { ButterfliesCluster } from './Butterfly3D';
import { ProceduralRose } from './ProceduralRose';

interface RoseGarden3DProps {
  revealedIndices: number[];
  onRevealRose: (phraseIndex: number) => void;
  detail: 'high' | 'medium';
  butterflyCount: number;
  reducedMotion: boolean;
  isLight?: boolean;
}

export const RoseGarden3D: React.FC<RoseGarden3DProps> = ({
  revealedIndices,
  onRevealRose,
  detail,
  butterflyCount,
  reducedMotion,
  isLight = false,
}) => {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const rayMatRef = useRef<THREE.ShaderMaterial>(null);

  const rayUniforms = useMemo(
    () => ({
      uColor: { value: new THREE.Color('#D4B483') },
      uIntensity: { value: 0.14 },
      uTime: { value: 0 },
    }),
    [],
  );

  useFrame(({ clock }) => {
    if (rayMatRef.current?.uniforms.uTime) {
      rayMatRef.current.uniforms.uTime.value = clock.getElapsedTime();
    }
  });

  return (
    <group position={[0, -0.35, 0]}>
      {/* Soft misty garden floor plane fading seamlessly into midnight/pearl fog */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -2.05, -0.5]} receiveShadow>
        <circleGeometry args={[12, 48]} />
        <meshStandardMaterial
          color={isLight ? '#F2DFE0' : '#12090D'}
          roughness={0.92}
          metalness={0.03}
        />
      </mesh>

      {/* Subtle volumetric champagne light shaft descending onto the centerpiece rose */}
      {!isLight && (
        <mesh position={[0, 2.2, -0.9]} rotation={[0.14, 0, 0]}>
          <coneGeometry args={[2.9, 6.2, 32, 1, true]} />
          <shaderMaterial
            ref={rayMatRef}
            vertexShader={VOLUMETRIC_RAY_VERTEX}
            fragmentShader={VOLUMETRIC_RAY_FRAGMENT}
            uniforms={rayUniforms}
            transparent
            depthWrite={false}
            blending={THREE.AdditiveBlending}
            side={THREE.DoubleSide}
          />
        </mesh>
      )}

      {/* 8 interactive hero roses */}
      {GARDEN_ROSES.map((node) => {
        const isRevealed = revealedIndices.includes(node.phraseIndex);
        const isHovered = hoveredIdx === node.phraseIndex;
        const glow = isHovered ? 0.85 : isRevealed ? 0.56 : 0.24;

        return (
          <ProceduralRose
            key={node.id}
            position={node.position}
            rotation={node.rotation}
            scale={isHovered ? node.scale * 1.1 : node.scale}
            outerColor={node.color}
            innerColor={node.innerColor}
            bloomProgress={isRevealed || isHovered ? 1.0 : 0.82}
            petalCount={detail === 'high' ? 24 : 18}
            detail={detail}
            showStem
            stemHeight={node.stemHeight}
            showLeaves
            glowIntensity={glow}
            swayOffset={node.swayOffset}
            reducedMotion={reducedMotion}
            onClick={() => onRevealRose(node.phraseIndex)}
            onPointerOver={() => {
              setHoveredIdx(node.phraseIndex);
              if (typeof document !== 'undefined') document.body.style.cursor = 'pointer';
            }}
            onPointerOut={() => {
              setHoveredIdx((prev) => (prev === node.phraseIndex ? null : prev));
              if (typeof document !== 'undefined') document.body.style.cursor = 'auto';
            }}
          />
        );
      })}

      {/* Floating luminous butterflies */}
      <ButterfliesCluster count={butterflyCount} reducedMotion={reducedMotion} />
    </group>
  );
};
