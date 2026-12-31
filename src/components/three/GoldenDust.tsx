import React, { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { GOLDEN_DUST_FRAGMENT, GOLDEN_DUST_VERTEX } from '../../shaders/atmosphericShaders';

interface GoldenDustProps {
  count?: number;
  spread?: [number, number, number];
  reducedMotion?: boolean;
  isLight?: boolean;
}

export const GoldenDust: React.FC<GoldenDustProps> = ({
  count = 160,
  spread = [14, 9, 10],
  reducedMotion = false,
  isLight = false,
}) => {
  const materialRef = useRef<THREE.ShaderMaterial>(null);

  const geometry = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    const positions = new Float32Array(count * 3);
    const sizes = new Float32Array(count);
    const phases = new Float32Array(count);

    for (let i = 0; i < count; i++) {
      const rx = ((Math.sin(i * 12.9898) * 43758.5453) % 1 + 1) % 1;
      const ry = ((Math.sin(i * 78.233) * 24634.6345) % 1 + 1) % 1;
      const rz = ((Math.sin(i * 39.425) * 17931.7131) % 1 + 1) % 1;

      positions[i * 3] = (rx - 0.5) * spread[0];
      positions[i * 3 + 1] = (ry - 0.5) * spread[1];
      positions[i * 3 + 2] = (rz - 0.5) * spread[2];

      sizes[i] = 1.6 + rx * 3.8;
      phases[i] = rz * Math.PI * 2;
    }

    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('aSize', new THREE.BufferAttribute(sizes, 1));
    geo.setAttribute('aPhase', new THREE.BufferAttribute(phases, 1));
    return geo;
  }, [count, spread]);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uPixelRatio: { value: typeof window !== 'undefined' ? Math.min(window.devicePixelRatio || 1, 2) : 1 },
      uSpeed: { value: reducedMotion ? 0.12 : 0.72 },
      uIsLight: { value: isLight ? 1.0 : 0.0 },
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [],
  );

  useEffect(() => {
    if (materialRef.current?.uniforms.uSpeed) {
      materialRef.current.uniforms.uSpeed.value = reducedMotion ? 0.12 : 0.72;
    }
  }, [reducedMotion]);

  useEffect(() => {
    if (materialRef.current?.uniforms.uIsLight) {
      materialRef.current.uniforms.uIsLight.value = isLight ? 1.0 : 0.0;
    }
  }, [isLight]);

  useEffect(() => {
    return () => {
      geometry.dispose();
    };
  }, [geometry]);

  useFrame(({ clock }) => {
    if (materialRef.current?.uniforms.uTime) {
      materialRef.current.uniforms.uTime.value = clock.getElapsedTime();
    }
  });

  return (
    <points geometry={geometry} frustumCulled={false}>
      <shaderMaterial
        ref={materialRef}
        vertexShader={GOLDEN_DUST_VERTEX}
        fragmentShader={GOLDEN_DUST_FRAGMENT}
        uniforms={uniforms}
        transparent
        depthWrite={false}
        blending={isLight ? THREE.NormalBlending : THREE.AdditiveBlending}
      />
    </points>
  );
};
