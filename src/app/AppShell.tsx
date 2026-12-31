import React, { Suspense, useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { PetalOverlay2D } from '../components/effects/PetalOverlay2D';
import { ErrorBoundary } from '../components/layout/ErrorBoundary';
import { AtmosphericFallbackBg } from '../components/layout/FallbackExperience';
import { SafeAreaHUD } from '../components/layout/SafeAreaHUD';
import { ANIMATION_TIMINGS } from '../config/experienceConfig';
import { GIFT_CONTENT } from '../content/giftContent';
import { useExperience } from '../context/ExperienceContext';
import { useQualityPreset } from '../hooks/useQualityPreset';
import { AwakeningScene } from '../scenes/Awakening/AwakeningScene';
import { BouquetScene } from '../scenes/Bouquet/BouquetScene';
import { EnvelopeScene } from '../scenes/Envelope/EnvelopeScene';
import { FinaleScene } from '../scenes/Finale/FinaleScene';
import { NameRevealScene } from '../scenes/NameReveal/NameRevealScene';
import { PersonalLetterScene } from '../scenes/PersonalLetter/PersonalLetterScene';
import { RoseGardenScene } from '../scenes/RoseGarden/RoseGardenScene';
import { disposeRoseTextures } from '../utils/roseTextures';
import { detectWebGLSupport } from '../utils/webgl';

// Lazy-load the heavy Three.js / R3F bundle for fast initial paint
const LazySceneCanvas = React.lazy(() => import('../components/three/SceneCanvas'));

export const AppShell: React.FC = () => {
  const {
    sceneId,
    reducedMotion,
    themeMode,
    revealedRoseIndices,
    revealRosePhrase,
    petalBurstTick,
    triggerPetalBurst,
    nextScene,
    replayKey,
  } = useExperience();
  const isLight = themeMode === 'light';

  const { preset, isMobile } = useQualityPreset();
  const [webglAvailable, setWebglAvailable] = useState<boolean>(() => detectWebGLSupport());
  const [isGivingBouquet, setIsGivingBouquet] = useState<boolean>(false);

  // Reset local bouquet animation on replay
  useEffect(() => {
    setIsGivingBouquet(false);
  }, [replayKey]);

  // Clean up shared GPU textures on app unmount
  useEffect(() => {
    return () => {
      disposeRoseTextures();
    };
  }, []);

  // Keyboard navigation between scenes (RTL intuitive: ArrowLeft = forward, ArrowRight = back)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.repeat) return;
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (sceneId === 'personal-letter') return;
      if (e.key === 'ArrowLeft') {
        nextScene();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [nextScene, sceneId]);

  const handleContextLost = useCallback(() => {
    setWebglAvailable(false);
  }, []);

  const handleGiveBouquet = useCallback(() => {
    if (isGivingBouquet) return;
    setIsGivingBouquet(true);
    triggerPetalBurst();
    window.setTimeout(
      () => {
        nextScene();
        setIsGivingBouquet(false);
      },
      reducedMotion ? 260 : ANIMATION_TIMINGS.petalBurstMs * 0.58,
    );
  }, [isGivingBouquet, nextScene, reducedMotion, triggerPetalBurst]);

  return (
    <main
      className={`relative min-h-[100dvh] w-full overflow-x-hidden transition-colors duration-500 ${
        isLight ? 'bg-[#FBF2EA] text-[#3B0D1D]' : 'bg-midnight text-ivory'
      }`}
    >
      {/* Background 3D WebGL stage with automatic graceful non-WebGL fallback */}
      {webglAvailable ? (
        <div
          aria-hidden="true"
          className="fixed inset-0 z-0 h-[100dvh] w-full"
          style={{
            pointerEvents:
              sceneId === 'rose-garden' || sceneId === 'bouquet' ? 'auto' : 'none',
          }}
        >
          <ErrorBoundary fallback={<AtmosphericFallbackBg isLight={isLight} />}>
            <Suspense
              fallback={
                <div
                  className={`flex h-full w-full items-center justify-center ${
                    isLight ? 'bg-[#FBF2EA]' : 'bg-midnight'
                  }`}
                >
                  <div className="flex flex-col items-center gap-3 text-center">
                    <span className="h-8 w-8 animate-pulse rounded-full border border-champagne/45 bg-royal/30" />
                    <p
                      className={`text-sm ${
                        isLight ? 'text-[#7A4452]' : 'text-champagne/80'
                      }`}
                    >
                      {GIFT_CONTENT.controls.loadingText}
                    </p>
                  </div>
                </div>
              }
            >
              <LazySceneCanvas
                sceneId={sceneId}
                preset={preset}
                isMobile={isMobile}
                reducedMotion={reducedMotion}
                revealedRoseIndices={revealedRoseIndices}
                onRevealRose={revealRosePhrase}
                petalBurstTick={petalBurstTick}
                isGivingBouquet={isGivingBouquet}
                themeMode={themeMode}
                onContextLost={handleContextLost}
              />
            </Suspense>
          </ErrorBoundary>
        </div>
      ) : (
        <AtmosphericFallbackBg isLight={isLight} />
      )}

      {/* Subtle 2D edge petals for envelope, letter, and non-WebGL mode */}
      {(!webglAvailable || sceneId === 'envelope' || sceneId === 'personal-letter') && (
        <PetalOverlay2D
          density={sceneId === 'personal-letter' ? 'low' : 'medium'}
          reducedMotion={reducedMotion}
        />
      )}

      {/* Persistent subtle dark vignette framing every scene */}
      <div
        aria-hidden="true"
        className="cinematic-vignette pointer-events-none fixed inset-0 z-[1]"
      />

      {/* Persistent minimal RTL chrome & accessibility controls */}
      <SafeAreaHUD />

      {/* Active scene UI layer */}
      <div
        className="relative z-10 min-h-[100dvh] w-full"
        style={{
          pointerEvents:
            sceneId === 'rose-garden' || sceneId === 'bouquet' ? 'none' : 'auto',
        }}
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={`${sceneId}-${replayKey}`}
            initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -12 }}
            transition={{ duration: reducedMotion ? 0.18 : 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="w-full [&_a]:pointer-events-auto [&_button]:pointer-events-auto [&_article]:pointer-events-auto"
          >
            {sceneId === 'awakening' && <AwakeningScene hasWebGL={webglAvailable} />}
            {sceneId === 'name-reveal' && <NameRevealScene />}
            {sceneId === 'rose-garden' && <RoseGardenScene hasWebGL={webglAvailable} />}
            {sceneId === 'bouquet' && (
              <BouquetScene
                hasWebGL={webglAvailable}
                isGivingBouquet={isGivingBouquet}
                onGiveBouquet={handleGiveBouquet}
              />
            )}
            {sceneId === 'envelope' && <EnvelopeScene />}
            {sceneId === 'personal-letter' && <PersonalLetterScene />}
            {sceneId === 'finale' && <FinaleScene hasWebGL={webglAvailable} />}
          </motion.div>
        </AnimatePresence>
      </div>
    </main>
  );
};
