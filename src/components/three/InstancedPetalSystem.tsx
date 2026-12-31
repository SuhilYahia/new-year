import React, { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import type { SceneId } from '../../types/experience';
import { createHeartTargetPositions, createLoosePetalGeometry } from '../../utils/roseGeometry';
import { getRoseTextures } from '../../utils/roseTextures';

interface InstancedPetalSystemProps {
  sceneId: SceneId;
  count: number;
  burstTick: number;
  reducedMotion?: boolean;
}

interface PetalAgent {
  driftPos: THREE.Vector3;
  driftRot: THREE.Euler;
  driftSpeed: number;
  driftAmp: number;
  phase: number;
  scale: number;
  currentPos: THREE.Vector3;
  burstVel: THREE.Vector3;
}

export const InstancedPetalSystem: React.FC<InstancedPetalSystemProps> = ({
  sceneId,
  count,
  burstTick,
  reducedMotion = false,
}) => {
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const lastBurstRef = useRef<number>(burstTick);
  const burstEnergyRef = useRef<number>(0);

  const geometry = useMemo(() => createLoosePetalGeometry(), []);
  const textures = useMemo(() => getRoseTextures(), []);
  const heartData = useMemo(() => createHeartTargetPositions(count), [count]);

  const material = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        bumpMap: textures.petalBump,
        bumpScale: 0.01,
        roughness: 0.58,
        metalness: 0.02,
        sheen: 0.72,
        sheenColor: new THREE.Color('#E8B4C2'),
        side: THREE.DoubleSide,
      }),
    [textures.petalBump],
  );

  const agents = useMemo<PetalAgent[]>(() => {
    const list: PetalAgent[] = [];
    for (let i = 0; i < count; i++) {
      const r1 = ((Math.sin((i + 3) * 19.19) * 43758.5453) % 1 + 1) % 1;
      const r2 = ((Math.sin((i + 7) * 73.13) * 24634.6345) % 1 + 1) % 1;
      const r3 = ((Math.sin((i + 11) * 41.77) * 17931.7131) % 1 + 1) % 1;

      const driftPos = new THREE.Vector3(
        (r1 - 0.5) * 11.5,
        (r2 - 0.5) * 8.5,
        (r3 - 0.5) * 7.5 - 0.8,
      );

      list.push({
        driftPos,
        driftRot: new THREE.Euler(r1 * Math.PI, r2 * Math.PI, r3 * Math.PI),
        driftSpeed: 0.22 + r2 * 0.42,
        driftAmp: 0.45 + r3 * 0.75,
        phase: r1 * Math.PI * 2,
        scale: 0.14 + r3 * 0.18,
        currentPos: driftPos.clone(),
        burstVel: new THREE.Vector3(
          (r1 - 0.5) * 3.8,
          1.4 + r2 * 2.8,
          (r3 - 0.5) * 2.6,
        ),
      });
    }
    return list;
  }, [count]);

  const dummy = useMemo(() => new THREE.Object3D(), []);
  const colorObj = useMemo(() => new THREE.Color(), []);

  useEffect(() => {
    if (!meshRef.current) return;
    const crimson = new THREE.Color('#A6193C');
    const deepRose = new THREE.Color('#700E28');
    const pink = new THREE.Color('#E8B4C2');
    const ivory = new THREE.Color('#FFF5E8');

    for (let i = 0; i < count; i++) {
      const m = heartData.colorMix[i] ?? 0.5;
      if (m < 0.42) {
        colorObj.copy(deepRose).lerp(crimson, m / 0.42);
      } else if (m < 0.8) {
        colorObj.copy(crimson).lerp(pink, (m - 0.42) / 0.38);
      } else {
        colorObj.copy(pink).lerp(ivory, (m - 0.8) / 0.2);
      }
      meshRef.current.setColorAt(i, colorObj);
    }
    if (meshRef.current.instanceColor) {
      meshRef.current.instanceColor.needsUpdate = true;
    }
  }, [count, heartData.colorMix, colorObj]);

  useEffect(() => {
    return () => {
      geometry.dispose();
      material.dispose();
    };
  }, [geometry, material]);

  useFrame(({ clock }, rawDelta) => {
    if (!meshRef.current) return;
    const delta = Math.min(rawDelta, 0.05);
    const t = clock.getElapsedTime();

    if (burstTick !== lastBurstRef.current) {
      lastBurstRef.current = burstTick;
      burstEnergyRef.current = reducedMotion ? 0 : 1.0;
    }
    if (burstEnergyRef.current > 0) {
      burstEnergyRef.current = Math.max(0, burstEnergyRef.current - delta * 0.42);
    }

    const isHeartMode = sceneId === 'finale';
    const isLetterQuiet = sceneId === 'personal-letter';
    const activeVisibleCount = isHeartMode ? count : Math.min(count, Math.floor(count * 0.18));
    const speedFactor = reducedMotion ? 0.12 : 1.0;

    for (let i = 0; i < count; i++) {
      const agent = agents[i];
      if (!agent) continue;

      if (i >= activeVisibleCount) {
        dummy.scale.setScalar(0);
        dummy.updateMatrix();
        meshRef.current.setMatrixAt(i, dummy.matrix);
        continue;
      }

      if (isHeartMode) {
        // Gentle breathing sculptural 3D floral heart
        const beat = reducedMotion ? 1 : 1 + Math.sin(t * 1.4) * 0.025;
        const rotY = reducedMotion ? 0 : Math.sin(t * 0.28) * 0.28;
        const hx = heartData.positions[i * 3] ?? 0;
        const hy = heartData.positions[i * 3 + 1] ?? 0;
        const hz = heartData.positions[i * 3 + 2] ?? 0;

        // Slight organic float offset so heart feels alive & petal-woven
        const floatY = Math.sin(t * 0.9 + agent.phase) * 0.045;
        const cosR = Math.cos(rotY);
        const sinR = Math.sin(rotY);

        const targetX = (hx * cosR - hz * sinR) * beat;
        const targetY = (hy + floatY + 0.12) * beat;
        const targetZ = (hx * sinR + hz * cosR) * beat;

        agent.currentPos.x = THREE.MathUtils.lerp(agent.currentPos.x, targetX, 1 - Math.exp(-2.1 * delta));
        agent.currentPos.y = THREE.MathUtils.lerp(agent.currentPos.y, targetY, 1 - Math.exp(-2.1 * delta));
        agent.currentPos.z = THREE.MathUtils.lerp(agent.currentPos.z, targetZ, 1 - Math.exp(-2.1 * delta));

        dummy.position.copy(agent.currentPos);
        dummy.rotation.set(
          (heartData.rotations[i * 3] ?? 0) + Math.sin(t * 0.7 + agent.phase) * 0.08,
          (heartData.rotations[i * 3 + 1] ?? 0) + rotY,
          heartData.rotations[i * 3 + 2] ?? 0,
        );
        dummy.scale.setScalar((heartData.scales[i] ?? 0.22) * beat);
      } else {
        // Falling & swirling luxury petals drifting around scenes
        const fallOffset = ((t * agent.driftSpeed * speedFactor + agent.phase) % 9.5) - 4.75;
        const swayX = Math.sin(t * 0.55 * speedFactor + agent.phase) * agent.driftAmp;
        const swayZ = Math.cos(t * 0.42 * speedFactor + agent.phase) * agent.driftAmp * 0.55;

        // Keep center screen calmer during the personal letter for 100% readability
        let xTarget = agent.driftPos.x + swayX;
        if (isLetterQuiet) {
          const sign = xTarget >= 0 ? 1 : -1;
          if (Math.abs(xTarget) < 3.4) xTarget = sign * (3.4 + (i % 5) * 0.35);
        }

        const burstX = burstEnergyRef.current * agent.burstVel.x * (1 - burstEnergyRef.current);
        const burstY = burstEnergyRef.current * agent.burstVel.y * 0.85;
        const burstZ = burstEnergyRef.current * agent.burstVel.z * 0.65;

        agent.currentPos.set(
          THREE.MathUtils.lerp(agent.currentPos.x, xTarget + burstX, 0.14),
          THREE.MathUtils.lerp(agent.currentPos.y, -fallOffset + burstY, 0.14),
          THREE.MathUtils.lerp(agent.currentPos.z, agent.driftPos.z + swayZ + burstZ, 0.14),
        );

        dummy.position.copy(agent.currentPos);
        dummy.rotation.set(
          agent.driftRot.x + t * 0.45 * speedFactor,
          agent.driftRot.y + t * 0.35 * speedFactor,
          agent.driftRot.z + Math.sin(t * 0.7 + agent.phase) * 0.5,
        );
        dummy.scale.setScalar(agent.scale * (isLetterQuiet ? 0.78 : 1.05));
      }

      dummy.updateMatrix();
      meshRef.current.setMatrixAt(i, dummy.matrix);
    }

    meshRef.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={meshRef} args={[geometry, material, count]} frustumCulled={false} />
  );
};
