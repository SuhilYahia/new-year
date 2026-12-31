import React, { useEffect, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Environment, Lightformer } from '@react-three/drei';
import { Bloom, EffectComposer, Vignette } from '@react-three/postprocessing';
import gsap from 'gsap';
import * as THREE from 'three';
import { ANIMATION_TIMINGS, CAMERA_KEYFRAMES, PALETTE } from '../../config/experienceConfig';
import type { QualityPreset, SceneId, ThemeMode } from '../../types/experience';
import { GoldenDust } from './GoldenDust';
import { InstancedPetalSystem } from './InstancedPetalSystem';
import { LuxuryBouquet3D } from './LuxuryBouquet3D';
import { ProceduralRose } from './ProceduralRose';
import { RoseGarden3D } from './RoseGarden3D';

interface SceneCanvasProps {
  sceneId: SceneId;
  preset: QualityPreset;
  isMobile: boolean;
  reducedMotion: boolean;
  revealedRoseIndices: number[];
  onRevealRose: (index: number) => void;
  petalBurstTick: number;
  isGivingBouquet: boolean;
  themeMode: ThemeMode;
  onContextLost: () => void;
}

const CameraRig: React.FC<{
  sceneId: SceneId;
  isMobile: boolean;
  reducedMotion: boolean;
}> = ({ sceneId, isMobile, reducedMotion }) => {
  const { camera, pointer } = useThree();
  const targetRef = useRef<THREE.Vector3>(new THREE.Vector3(0, 0.18, 0));
  const tweenRef = useRef<gsap.core.Timeline | null>(null);

  useEffect(() => {
    const kf = CAMERA_KEYFRAMES[sceneId];
    const destPos = isMobile && kf.mobilePosition ? kf.mobilePosition : kf.position;
    const destFov = isMobile && kf.mobileFov ? kf.mobileFov : kf.fov;

    tweenRef.current?.kill();

    if (reducedMotion) {
      camera.position.set(destPos[0], destPos[1], destPos[2]);
      targetRef.current.set(kf.target[0], kf.target[1], kf.target[2]);
      if (camera instanceof THREE.PerspectiveCamera) {
        camera.fov = destFov;
        camera.updateProjectionMatrix();
      }
      camera.lookAt(targetRef.current);
      return;
    }

    const tl = gsap.timeline({ defaults: { ease: 'power2.inOut', duration: ANIMATION_TIMINGS.cameraTweenDuration } });
    tl.to(camera.position, { x: destPos[0], y: destPos[1], z: destPos[2] }, 0);
    tl.to(targetRef.current, { x: kf.target[0], y: kf.target[1], z: kf.target[2] }, 0);

    if (camera instanceof THREE.PerspectiveCamera) {
      tl.to(
        camera,
        {
          fov: destFov,
          onUpdate: () => camera.updateProjectionMatrix(),
        },
        0,
      );
    }

    tweenRef.current = tl;
    return () => {
      tl.kill();
    };
  }, [camera, sceneId, isMobile, reducedMotion]);

  useFrame(() => {
    // Subtle living handheld drift & pointer parallax except while reading letter
    const driftScale = reducedMotion || sceneId === 'personal-letter' ? 0 : 0.14;
    camera.lookAt(
      targetRef.current.x + pointer.x * driftScale,
      targetRef.current.y + pointer.y * driftScale * 0.65,
      targetRef.current.z,
    );
  });

  return null;
};

const SceneWorld: React.FC<{
  sceneId: SceneId;
  preset: QualityPreset;
  isMobile: boolean;
  reducedMotion: boolean;
  revealedRoseIndices: number[];
  onRevealRose: (index: number) => void;
  petalBurstTick: number;
  isGivingBouquet: boolean;
  isLight: boolean;
}> = ({
  sceneId,
  preset,
  isMobile,
  reducedMotion,
  revealedRoseIndices,
  onRevealRose,
  petalBurstTick,
  isGivingBouquet,
  isLight,
}) => {
  const showAwakeningRose = sceneId === 'awakening' || sceneId === 'name-reveal';
  const showGarden = sceneId === 'rose-garden';
  const showBouquet = sceneId === 'bouquet';

  const bgColor = isLight
    ? sceneId === 'rose-garden'
      ? '#F6E5E6'
      : '#FBF2EA'
    : PALETTE.midnight;
  const fogColor = isLight
    ? sceneId === 'rose-garden'
      ? '#F3DDDF'
      : '#F8EAE4'
    : sceneId === 'rose-garden'
      ? '#18080F'
      : '#0B0609';

  return (
    <>
      <color attach="background" args={[bgColor]} />
      <fogExp2 attach="fog" args={[fogColor, isLight ? 0.048 : 0.068]} />

      <CameraRig sceneId={sceneId} isMobile={isMobile} reducedMotion={reducedMotion} />

      {/* Cinematic lighting tailored for Midnight Velvet Dark or Pearl Atelier Light */}
      <ambientLight
        intensity={isLight ? 0.72 : sceneId === 'personal-letter' ? 0.25 : 0.34}
        color={isLight ? '#FFF8F2' : '#FFE9DC'}
      />
      <hemisphereLight
        args={[isLight ? '#FFFDF9' : '#F2D7C9', isLight ? '#E8C6C8' : '#2E0A17', isLight ? 0.85 : 0.55]}
      />

      {/* Key warm spotlight sculpting velvet rose petals */}
      <spotLight
        position={[3.4, 5.2, 4.6]}
        angle={0.48}
        penumbra={0.85}
        intensity={isLight ? 38 : sceneId === 'awakening' ? 42 : 34}
        color={isLight ? '#FFF4E6' : '#FFEAD0'}
        castShadow={preset.tier !== 'low'}
        shadow-mapSize={[preset.shadowMapSize, preset.shadowMapSize]}
      />

      {/* Deep royal rose rim light from behind-left */}
      <pointLight
        position={[-3.8, 2.2, -3.2]}
        intensity={isLight ? 9 : 14}
        color={isLight ? '#F088A2' : '#E63963'}
        distance={14}
      />

      {/* Delicate champagne fill beneath focal bloom */}
      <pointLight
        position={[0.4, -1.8, 2.8]}
        intensity={isLight ? 5.5 : 6.5}
        color={isLight ? '#F5DEC4' : '#D4B483'}
        distance={10}
      />

      {/* Procedural studio softbox environment (zero external HDRI fetches) */}
      <Environment resolution={128} frames={1} environmentIntensity={0.45}>
        <Lightformer
          form="ring"
          intensity={1.8}
          color="#FFF5E8"
          scale={8}
          position={[0, 6, 2]}
          rotation={[Math.PI / 2, 0, 0]}
        />
        <Lightformer
          form="rect"
          intensity={1.4}
          color="#D4B483"
          scale={[6, 3, 1]}
          position={[5, 2, 3]}
          rotation={[0, -Math.PI / 3, 0]}
        />
        <Lightformer
          form="rect"
          intensity={1.2}
          color="#A6193C"
          scale={[8, 4, 1]}
          position={[-5, 1, -4]}
          rotation={[0, Math.PI / 3, 0]}
        />
      </Environment>

      {/* Scene 01 & 02: Single iconic photorealistic hero rose */}
      {showAwakeningRose && (
        <group
          position={[
            0,
            sceneId === 'name-reveal' ? -0.95 : isMobile ? 0.55 : 0.42,
            sceneId === 'name-reveal' ? -1.85 : 0,
          ]}
          scale={sceneId === 'name-reveal' ? 0.82 : isMobile ? 0.96 : 1.05}
        >
          <ProceduralRose
            rotation={[0.56, -0.22, 0.03]}
            outerColor={PALETTE.royalRose}
            innerColor="#420617"
            bloomProgress={sceneId === 'awakening' ? 0.86 : 0.96}
            animateBloomFrom={sceneId === 'awakening' ? 0.16 : 0.82}
            petalCount={preset.roseSegmentDetail === 'high' ? 34 : 26}
            detail={preset.roseSegmentDetail}
            showStem
            stemHeight={2.6}
            showLeaves
            showDewdrops
            glowIntensity={isLight ? 0.06 : sceneId === 'name-reveal' ? 0.34 : 0.24}
            reducedMotion={reducedMotion}
          />
        </group>
      )}

      {/* Scene 03: Enchanted Garden of Love */}
      {showGarden && (
        <RoseGarden3D
          revealedIndices={revealedRoseIndices}
          onRevealRose={onRevealRose}
          detail={preset.roseSegmentDetail}
          butterflyCount={preset.butterflyCount}
          reducedMotion={reducedMotion}
          isLight={isLight}
        />
      )}

      {/* Scene 04: Couture Luxury Bouquet */}
      {showBouquet && (
        <LuxuryBouquet3D
          detail={preset.roseSegmentDetail}
          reducedMotion={reducedMotion}
          isGivingGift={isGivingBouquet}
        />
      )}

      {/* Persistent golden dust & GPU-instanced petals (morph into 3D Floral Heart in Scene 07) */}
      <GoldenDust count={preset.dustCount} reducedMotion={reducedMotion} isLight={isLight} />
      <InstancedPetalSystem
        sceneId={sceneId}
        count={preset.heartPetalCount}
        burstTick={petalBurstTick}
        reducedMotion={reducedMotion}
      />

      {/* Subtle selective bloom & cinema vignette on capable devices */}
      {preset.enablePostProcessing && !isLight && (
        <EffectComposer multisampling={0}>
          <Bloom
            mipmapBlur
            luminanceThreshold={0.72}
            intensity={preset.bloomIntensity}
            radius={0.62}
          />
          <Vignette offset={0.28} darkness={0.55} />
        </EffectComposer>
      )}
    </>
  );
};

export const SceneCanvas: React.FC<SceneCanvasProps> = ({
  sceneId,
  preset,
  isMobile,
  reducedMotion,
  revealedRoseIndices,
  onRevealRose,
  petalBurstTick,
  isGivingBouquet,
  themeMode,
  onContextLost,
}) => {
  const isLight = themeMode === 'light';
  return (
    <Canvas
      dpr={preset.dpr}
      shadows={preset.tier !== 'low'}
      camera={{ position: [0.1, 0.72, 4.35], fov: isMobile ? 44 : 38, near: 0.1, far: 40 }}
      gl={{
        antialias: preset.tier !== 'low',
        powerPreference: 'high-performance',
        alpha: false,
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: 1.08,
      }}
      onCreated={({ gl }) => {
        const handleLost = (e: Event) => {
          e.preventDefault();
          onContextLost();
        };
        gl.domElement.addEventListener('webglcontextlost', handleLost, false);
      }}
      className="h-full w-full"
    >
      <SceneWorld
        sceneId={sceneId}
        preset={preset}
        isMobile={isMobile}
        reducedMotion={reducedMotion}
        revealedRoseIndices={revealedRoseIndices}
        onRevealRose={onRevealRose}
        petalBurstTick={petalBurstTick}
        isGivingBouquet={isGivingBouquet}
        isLight={isLight}
      />
    </Canvas>
  );
};

export default SceneCanvas;
