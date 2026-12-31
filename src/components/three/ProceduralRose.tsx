import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { createRoseLeafGeometry, createRosePetalGeometry, createSepalGeometry } from '../../utils/roseGeometry';
import { getRoseTextures } from '../../utils/roseTextures';

export interface ProceduralRoseProps {
  position?: [number, number, number];
  rotation?: [number, number, number];
  scale?: number;
  outerColor?: string;
  innerColor?: string;
  /** 0 = closed bud, 1 = opulent full bloom */
  bloomProgress?: number;
  /** Number of sculpted petals in the golden-angle spiral */
  petalCount?: number;
  detail?: 'high' | 'medium';
  showStem?: boolean;
  stemHeight?: number;
  showLeaves?: boolean;
  showDewdrops?: boolean;
  glowIntensity?: number;
  swayOffset?: number;
  animateBloomFrom?: number;
  reducedMotion?: boolean;
  onClick?: () => void;
  onPointerOver?: () => void;
  onPointerOut?: () => void;
}

const GOLDEN_ANGLE = 2.399963229728653; // ~137.508 deg in radians

// Cache shared geometries across all rose instances so memory stays lean
let sharedHighPetal: THREE.BufferGeometry | null = null;
let sharedMedPetal: THREE.BufferGeometry | null = null;
let sharedSepal: THREE.BufferGeometry | null = null;
let sharedLeaf: THREE.BufferGeometry | null = null;

function getSharedRoseGeometries(detail: 'high' | 'medium') {
  if (!sharedHighPetal) sharedHighPetal = createRosePetalGeometry('high', 0.36);
  if (!sharedMedPetal) sharedMedPetal = createRosePetalGeometry('medium', 0.3);
  if (!sharedSepal) sharedSepal = createSepalGeometry();
  if (!sharedLeaf) sharedLeaf = createRoseLeafGeometry();
  return {
    petal: detail === 'high' ? sharedHighPetal : sharedMedPetal,
    sepal: sharedSepal,
    leaf: sharedLeaf,
  };
}

interface PetalSpec {
  index: number;
  t: number; // 0 = innermost heart, 1 = outermost petal
  angle: number;
  radius: number;
  yOffset: number;
  closedTilt: number;
  openTilt: number;
  scaleX: number;
  scaleY: number;
  scaleZ: number;
  color: THREE.Color;
  twist: number;
}

export const ProceduralRose: React.FC<ProceduralRoseProps> = ({
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  scale = 1,
  outerColor = '#A6193C',
  innerColor = '#4A081A',
  bloomProgress = 1,
  petalCount = 28,
  detail = 'high',
  showStem = true,
  stemHeight = 2.1,
  showLeaves = true,
  showDewdrops = false,
  glowIntensity = 0,
  swayOffset = 0,
  animateBloomFrom,
  reducedMotion = false,
  onClick,
  onPointerOver,
  onPointerOut,
}) => {
  const rootRef = useRef<THREE.Group>(null);
  const petalRefs = useRef<(THREE.Mesh | null)[]>([]);
  const currentBloomRef = useRef<number>(animateBloomFrom ?? bloomProgress);

  const geometries = useMemo(() => getSharedRoseGeometries(detail), [detail]);
  const textures = useMemo(() => getRoseTextures(), []);

  // Build golden-angle phyllotaxis petal specifications (tight classic rose spiral heart)
  const petals = useMemo<PetalSpec[]>(() => {
    const outerC = new THREE.Color(outerColor);
    const innerC = new THREE.Color(innerColor);
    const list: PetalSpec[] = [];

    for (let i = 0; i < petalCount; i++) {
      const t = i / Math.max(1, petalCount - 1);
      const angle = i * GOLDEN_ANGLE;

      // Tighter spiral core expanding gradually outward like a real Hybrid Tea rose
      const radius = 0.025 + Math.pow(t, 1.55) * 0.21;
      const yOffset = 0.06 + (1 - t) * 0.14 - Math.pow(t, 1.65) * 0.11;

      // Closed bud hugs upright tightly; full bloom fans outer rings while inner heart stays upright & swirled!
      const closedTilt = 0.04 + t * 0.28;
      const openTilt = 0.08 + Math.pow(t, 1.38) * 1.08;

      const scaleBase = 0.34 + Math.pow(t, 0.78) * 0.72;
      const petalColor = innerC.clone().lerp(outerC, Math.pow(t, 0.65));

      list.push({
        index: i,
        t,
        angle,
        radius,
        yOffset,
        closedTilt,
        openTilt,
        scaleX: scaleBase * (0.98 + t * 0.12),
        scaleY: scaleBase * (0.92 + t * 0.14),
        scaleZ: scaleBase * 0.94,
        color: petalColor,
        twist: Math.sin(i * 2.1) * 0.045,
      });
    }
    return list;
  }, [outerColor, innerColor, petalCount]);

  // Share 4 velvety PBR materials per rose instead of 32 separate shader instances (dramatic GPU/FPS boost!)
  const ringMaterials = useMemo(() => {
    const outerC = new THREE.Color(outerColor);
    const innerC = new THREE.Color(innerColor);
    const sheenC = new THREE.Color(outerColor === '#FFF5E8' ? '#FFE8D2' : '#F2B8C8');
    return [0, 0.35, 0.7, 1].map((mixFactor) => {
      const col = innerC.clone().lerp(outerC, Math.pow(mixFactor, 0.72));
      return new THREE.MeshPhysicalMaterial({
        color: col,
        bumpMap: textures.petalBump,
        bumpScale: 0.011,
        roughnessMap: textures.petalRoughness,
        roughness: 0.64,
        metalness: 0.02,
        sheen: 0.85,
        sheenRoughness: 0.58,
        sheenColor: sheenC,
        emissive: col,
        emissiveIntensity: 0.08,
        side: THREE.DoubleSide,
      });
    });
  }, [outerColor, innerColor, textures.petalBump, textures.petalRoughness]);

  React.useEffect(() => {
    return () => {
      ringMaterials.forEach((m) => m.dispose());
    };
  }, [ringMaterials]);

  // Keep emissive glow synchronized with interactive hover/selection without recreating materials
  React.useEffect(() => {
    const targetEmissive = 0.08 + glowIntensity * 0.32;
    ringMaterials.forEach((m) => {
      m.emissiveIntensity = targetEmissive;
    });
  }, [glowIntensity, ringMaterials]);

  // Curved organic stem geometry
  const stemGeometry = useMemo(() => {
    if (!showStem) return null;
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, -0.1, 0),
      new THREE.Vector3(0.06, -stemHeight * 0.32, -0.04),
      new THREE.Vector3(-0.07, -stemHeight * 0.68, 0.05),
      new THREE.Vector3(0.02, -stemHeight, 0.0),
    ]);
    return new THREE.TubeGeometry(curve, 16, 0.036, 8, false);
  }, [showStem, stemHeight]);

  // Clean up per-instance stem geometry
  React.useEffect(() => {
    return () => {
      stemGeometry?.dispose();
    };
  }, [stemGeometry]);

  const leafMaterial = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        map: textures.leafColor,
        bumpMap: textures.leafBump,
        bumpScale: 0.015,
        roughness: 0.52,
        metalness: 0.04,
        sheen: 0.25,
        sheenColor: new THREE.Color('#4a7c52'),
        side: THREE.DoubleSide,
      }),
    [textures.leafColor, textures.leafBump],
  );

  React.useEffect(() => {
    return () => {
      leafMaterial.dispose();
    };
  }, [leafMaterial]);

  useFrame(({ clock }, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05);
    const t = clock.getElapsedTime();

    // Smooth organic bloom interpolation toward target
    const lerpSpeed = reducedMotion ? 10 : 1.15;
    currentBloomRef.current = THREE.MathUtils.lerp(
      currentBloomRef.current,
      bloomProgress,
      1 - Math.exp(-lerpSpeed * delta),
    );
    const b = currentBloomRef.current;

    // Gentle living breeze sway
    if (rootRef.current && !reducedMotion) {
      rootRef.current.rotation.z = rotation[2] + Math.sin(t * 0.62 + swayOffset) * 0.032;
      rootRef.current.rotation.x = rotation[0] + Math.cos(t * 0.48 + swayOffset) * 0.024;
    }

    // Per-petal inner-to-outer opening wave + delicate breathing
    for (let i = 0; i < petals.length; i++) {
      const mesh = petalRefs.current[i];
      const spec = petals[i];
      if (!mesh || !spec) continue;

      // Outer petals unfurl slightly earlier than tight center heart
      const staggered = THREE.MathUtils.clamp((b - (1 - spec.t) * 0.22) / 0.78, 0, 1);
      const eased = 1 - Math.pow(1 - staggered, 3);
      const breath = reducedMotion ? 0 : Math.sin(t * 0.95 + spec.index * 0.4 + swayOffset) * 0.018;

      const tilt = THREE.MathUtils.lerp(spec.closedTilt, spec.openTilt, eased) + breath;
      mesh.rotation.x = -tilt;
      mesh.position.z = Math.cos(spec.angle) * spec.radius * (0.65 + 0.55 * eased);
      mesh.position.x = Math.sin(spec.angle) * spec.radius * (0.65 + 0.55 * eased);
    }
  });

  // Glow sprite opacity for interactive / selected garden roses
  const haloOpacity = Math.min(0.85, glowIntensity);

  return (
    <group
      ref={rootRef}
      position={position}
      rotation={rotation}
      scale={scale}
      onClick={
        onClick
          ? (e) => {
              e.stopPropagation();
              onClick();
            }
          : undefined
      }
      onPointerOver={
        onPointerOver
          ? (e) => {
              e.stopPropagation();
              onPointerOver();
            }
          : undefined
      }
      onPointerOut={
        onPointerOut
          ? (e) => {
              e.stopPropagation();
              onPointerOut();
            }
          : undefined
      }
    >
      {/* Velvet rose petals arranged along golden-angle spiral */}
      <group position={[0, 0.05, 0]}>
        {petals.map((spec) => {
          const isOuter = spec.t > 0.45;
          const matIdx = Math.min(3, Math.floor(spec.t * 4));
          const sharedMat = ringMaterials[matIdx];
          return (
            <group key={spec.index} rotation={[0, spec.angle, 0]}>
              <mesh
                ref={(el) => {
                  petalRefs.current[spec.index] = el;
                }}
                geometry={geometries.petal}
                material={sharedMat}
                position={[0, spec.yOffset, spec.radius]}
                rotation={[-spec.closedTilt, 0, spec.twist]}
                scale={[spec.scaleX, spec.scaleY, spec.scaleZ]}
                castShadow={isOuter && detail === 'high'}
                receiveShadow
              />
            </group>
          );
        })}

        {/* Optional glistening dewdrops on outer hero petals */}
        {showDewdrops && (
          <>
            <mesh position={[0.26, 0.24, 0.38]} scale={0.026}>
              <sphereGeometry args={[1, 14, 14]} />
              <meshPhysicalMaterial
                color="#FFF5E8"
                roughness={0.05}
                metalness={0.0}
                clearcoat={1}
                clearcoatRoughness={0.05}
                transparent
                opacity={0.78}
              />
            </mesh>
            <mesh position={[-0.31, 0.16, 0.29]} scale={0.02}>
              <sphereGeometry args={[1, 12, 12]} />
              <meshPhysicalMaterial
                color="#FFF5E8"
                roughness={0.05}
                metalness={0.0}
                clearcoat={1}
                transparent
                opacity={0.72}
              />
            </mesh>
          </>
        )}
      </group>

      {/* Calyx receptacle & 5 arched green sepals */}
      <group position={[0, -0.08, 0]}>
        <mesh scale={[0.13, 0.16, 0.13]} material={leafMaterial}>
          <sphereGeometry args={[1, 12, 10]} />
        </mesh>
        {[0, 1, 2, 3, 4].map((i) => (
          <group key={i} rotation={[0, (i * Math.PI * 2) / 5 + 0.3, 0]}>
            <mesh
              geometry={geometries.sepal}
              position={[0, 0.04, 0.1]}
              rotation={[-0.55, 0, 0]}
              scale={[1.05, 0.95, 1.0]}
              material={leafMaterial}
            />
          </group>
        ))}
      </group>

      {/* Curved stem & serrated leaves */}
      {showStem && stemGeometry && (
        <mesh geometry={stemGeometry} material={leafMaterial} receiveShadow />
      )}

      {showStem && showLeaves && (
        <group>
          {/* Upper leaf cluster */}
          <group position={[0.04, -stemHeight * 0.34, 0.02]} rotation={[0.45, 0.7, -0.78]} scale={0.85}>
            <mesh geometry={geometries.leaf} material={leafMaterial} />
            <mesh
              geometry={geometries.leaf}
              position={[-0.14, -0.06, 0]}
              rotation={[0.2, 0.1, 0.72]}
              scale={0.68}
              material={leafMaterial}
            />
            <mesh
              geometry={geometries.leaf}
              position={[0.14, -0.06, 0]}
              rotation={[0.2, -0.1, -0.72]}
              scale={0.68}
              material={leafMaterial}
            />
          </group>

          {/* Lower opposite leaf cluster */}
          <group position={[-0.06, -stemHeight * 0.62, 0.03]} rotation={[0.5, -2.1, 0.7]} scale={0.96}>
            <mesh geometry={geometries.leaf} material={leafMaterial} />
            <mesh
              geometry={geometries.leaf}
              position={[-0.15, -0.05, 0]}
              rotation={[0.2, 0.1, 0.74]}
              scale={0.72}
              material={leafMaterial}
            />
            <mesh
              geometry={geometries.leaf}
              position={[0.15, -0.05, 0]}
              rotation={[0.2, -0.1, -0.74]}
              scale={0.72}
              material={leafMaterial}
            />
          </group>

          {/* Small sculpted thorns */}
          <mesh position={[0.055, -stemHeight * 0.48, -0.01]} rotation={[0, 0, -1.2]}>
            <coneGeometry args={[0.024, 0.085, 6]} />
            <meshStandardMaterial color="#3c2620" roughness={0.68} />
          </mesh>
          <mesh position={[-0.06, -stemHeight * 0.78, 0.04]} rotation={[0.3, 0, 1.3]}>
            <coneGeometry args={[0.022, 0.08, 6]} />
            <meshStandardMaterial color="#3c2620" roughness={0.68} />
          </mesh>
        </group>
      )}

      {/* Soft atmospheric rose glow sprite (for interactive highlights & awakening warmth) */}
      {haloOpacity > 0.01 && (
        <sprite position={[0, 0.18, 0]} scale={[2.35, 2.35, 1]}>
          <spriteMaterial
            map={textures.glowSprite}
            transparent
            opacity={haloOpacity}
            blending={THREE.AdditiveBlending}
            depthWrite={false}
          />
        </sprite>
      )}
    </group>
  );
};
