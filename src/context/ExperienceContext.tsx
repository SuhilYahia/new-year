import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { ANIMATION_TIMINGS } from '../config/experienceConfig';
import { GIFT_CONTENT } from '../content/giftContent';
import { useSystemReducedMotion } from '../hooks/useReducedMotion';
import { audioEngine } from '../services/audioEngine';
import type { SceneId, ThemeMode } from '../types/experience';

const THEME_STORAGE_KEY = 'mom-2027-theme';

function readInitialTheme(): ThemeMode {
  if (typeof window === 'undefined') return 'dark';
  try {
    const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (saved === 'light' || saved === 'dark') return saved;
  } catch {
    // Ignore storage access errors in restricted contexts
  }
  return 'dark';
}

interface ExperienceContextValue {
  sceneIndex: number;
  sceneId: SceneId;
  totalScenes: number;
  isTransitioning: boolean;
  hasStarted: boolean;
  isAudioMuted: boolean;
  audioStarted: boolean;
  reducedMotion: boolean;
  themeMode: ThemeMode;
  revealedRoseIndices: number[];
  isEnvelopeOpened: boolean;
  replayKey: number;
  petalBurstTick: number;
  goToScene: (targetIndex: number, options?: { force?: boolean }) => void;
  nextScene: () => void;
  prevScene: () => void;
  startJourney: () => void;
  toggleAudio: () => void;
  toggleReducedMotion: () => void;
  toggleTheme: () => void;
  revealRosePhrase: (index: number) => void;
  setEnvelopeOpened: (opened: boolean) => void;
  jumpToLetter: () => void;
  triggerPetalBurst: () => void;
  replay: () => void;
}

const ExperienceContext = createContext<ExperienceContextValue | null>(null);

export const ExperienceProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const systemReducedMotion = useSystemReducedMotion();
  const [manualReducedMotion, setManualReducedMotion] = useState<boolean | null>(null);
  const [themeMode, setThemeMode] = useState<ThemeMode>(() => readInitialTheme());

  const [sceneIndex, setSceneIndex] = useState<number>(0);
  const [isTransitioning, setIsTransitioning] = useState<boolean>(false);
  const [hasStarted, setHasStarted] = useState<boolean>(false);
  const [isAudioMuted, setIsAudioMuted] = useState<boolean>(false);
  const [audioStarted, setAudioStarted] = useState<boolean>(false);
  const [revealedRoseIndices, setRevealedRoseIndices] = useState<number[]>([]);
  const [isEnvelopeOpened, setIsEnvelopeOpened] = useState<boolean>(false);
  const [replayKey, setReplayKey] = useState<number>(0);
  const [petalBurstTick, setPetalBurstTick] = useState<number>(0);

  const transitionTimerRef = useRef<number | null>(null);
  const reducedMotion = manualReducedMotion ?? systemReducedMotion;
  const totalScenes = GIFT_CONTENT.scenesMeta.length;
  const sceneId: SceneId = GIFT_CONTENT.scenesMeta[sceneIndex]?.id ?? 'awakening';

  const clearTransitionTimer = useCallback(() => {
    if (transitionTimerRef.current !== null) {
      window.clearTimeout(transitionTimerRef.current);
      transitionTimerRef.current = null;
    }
  }, []);

  useEffect(() => {
    audioEngine.setSceneMood(sceneId);
  }, [sceneId]);

  useEffect(() => {
    if (typeof document === 'undefined') return;
    document.documentElement.dataset.theme = themeMode;
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, themeMode);
    } catch {
      // Ignore storage write errors
    }
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', themeMode === 'light' ? '#FBF2EA' : '#080609');
    }
  }, [themeMode]);

  useEffect(() => {
    const onVisibility = () => {
      audioEngine.pauseForVisibility(document.hidden);
    };
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      document.removeEventListener('visibilitychange', onVisibility);
      clearTransitionTimer();
      audioEngine.dispose();
    };
  }, [clearTransitionTimer]);

  const goToScene = useCallback(
    (targetIndex: number, options?: { force?: boolean }) => {
      const clamped = Math.max(0, Math.min(totalScenes - 1, targetIndex));
      if (clamped === sceneIndex) return;
      if (isTransitioning && !options?.force) return;

      setIsTransitioning(true);
      setSceneIndex(clamped);
      if (clamped > 0) {
        setHasStarted(true);
      }

      if (audioEngine.started && !audioEngine.muted) {
        const pitchScale = 0.92 + clamped * 0.045;
        audioEngine.playChime(pitchScale);
      }

      clearTransitionTimer();
      transitionTimerRef.current = window.setTimeout(
        () => {
          setIsTransitioning(false);
        },
        reducedMotion ? 160 : ANIMATION_TIMINGS.sceneTransitionMs,
      );
    },
    [clearTransitionTimer, isTransitioning, reducedMotion, sceneIndex, totalScenes],
  );

  const nextScene = useCallback(() => {
    if (sceneIndex < totalScenes - 1) {
      goToScene(sceneIndex + 1, { force: true });
    }
  }, [goToScene, sceneIndex, totalScenes]);

  const prevScene = useCallback(() => {
    if (sceneIndex > 0) {
      goToScene(sceneIndex - 1, { force: true });
    }
  }, [goToScene, sceneIndex]);

  const triggerPetalBurst = useCallback(() => {
    setPetalBurstTick((tick) => tick + 1);
  }, []);

  const startJourney = useCallback(() => {
    setHasStarted(true);
    const started = audioEngine.start();
    setAudioStarted(started);
    setIsAudioMuted(false);
    triggerPetalBurst();
    audioEngine.playChime(1.0);
    goToScene(1);
  }, [goToScene, triggerPetalBurst]);

  const toggleAudio = useCallback(() => {
    if (!audioEngine.started) {
      const ok = audioEngine.start();
      setAudioStarted(ok);
      setIsAudioMuted(false);
      return;
    }
    const nextMuted = !isAudioMuted;
    setIsAudioMuted(nextMuted);
    audioEngine.setMuted(nextMuted);
  }, [isAudioMuted]);

  const toggleReducedMotion = useCallback(() => {
    setManualReducedMotion((prev) => !(prev ?? systemReducedMotion));
  }, [systemReducedMotion]);

  const toggleTheme = useCallback(() => {
    setThemeMode((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  const revealRosePhrase = useCallback((index: number) => {
    setRevealedRoseIndices((prev) => (prev.includes(index) ? prev : [...prev, index]));
    if (audioEngine.started && !audioEngine.muted) {
      audioEngine.playChime(1.0 + (index % 5) * 0.08);
    }
  }, []);

  const jumpToLetter = useCallback(() => {
    setHasStarted(true);
    setIsEnvelopeOpened(true);
    goToScene(5, { force: true });
  }, [goToScene]);

  const replay = useCallback(() => {
    clearTransitionTimer();
    setIsTransitioning(false);
    setRevealedRoseIndices([]);
    setIsEnvelopeOpened(false);
    setSceneIndex(0);
    setHasStarted(false);
    setReplayKey((key) => key + 1);
    window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
    if (audioEngine.started && !audioEngine.muted) {
      audioEngine.playChime(0.88);
    }
  }, [clearTransitionTimer, reducedMotion]);

  const value = useMemo<ExperienceContextValue>(
    () => ({
      sceneIndex,
      sceneId,
      totalScenes,
      isTransitioning,
      hasStarted,
      isAudioMuted,
      audioStarted,
      reducedMotion,
      themeMode,
      revealedRoseIndices,
      isEnvelopeOpened,
      replayKey,
      petalBurstTick,
      goToScene,
      nextScene,
      prevScene,
      startJourney,
      toggleAudio,
      toggleReducedMotion,
      toggleTheme,
      revealRosePhrase,
      setEnvelopeOpened: setIsEnvelopeOpened,
      jumpToLetter,
      triggerPetalBurst,
      replay,
    }),
    [
      sceneIndex,
      sceneId,
      totalScenes,
      isTransitioning,
      hasStarted,
      isAudioMuted,
      audioStarted,
      reducedMotion,
      themeMode,
      revealedRoseIndices,
      isEnvelopeOpened,
      replayKey,
      petalBurstTick,
      goToScene,
      nextScene,
      prevScene,
      startJourney,
      toggleAudio,
      toggleReducedMotion,
      toggleTheme,
      revealRosePhrase,
      jumpToLetter,
      triggerPetalBurst,
      replay,
    ],
  );

  return <ExperienceContext.Provider value={value}>{children}</ExperienceContext.Provider>;
};

// eslint-disable-next-line react-refresh/only-export-components
export function useExperience(): ExperienceContextValue {
  const ctx = useContext(ExperienceContext);
  if (!ctx) {
    throw new Error('useExperience must be used inside ExperienceProvider');
  }
  return ctx;
}
