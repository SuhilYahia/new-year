import { useEffect, useState } from 'react';
import { QUALITY_PRESETS } from '../config/experienceConfig';
import type { QualityPreset, QualityTier } from '../types/experience';

function detectInitialTier(): QualityTier {
  if (typeof window === 'undefined') return 'medium';
  const width = window.innerWidth;
  const cores = typeof navigator !== 'undefined' ? navigator.hardwareConcurrency || 4 : 4;
  const memory =
    typeof navigator !== 'undefined' && 'deviceMemory' in navigator
      ? Number((navigator as Navigator & { deviceMemory?: number }).deviceMemory || 4)
      : 4;

  const isSmallScreen = width < 768;
  if (isSmallScreen || cores <= 4 || memory <= 3) {
    return 'low';
  }
  if (width >= 1280 && cores >= 8 && memory >= 6) {
    return 'high';
  }
  return 'medium';
}

export function useQualityPreset(): { preset: QualityPreset; isMobile: boolean } {
  const [tier, setTier] = useState<QualityTier>(() => detectInitialTier());
  const [isMobile, setIsMobile] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerWidth < 768 : false,
  );

  useEffect(() => {
    const onResize = () => {
      setIsMobile(window.innerWidth < 768);
      setTier(detectInitialTier());
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  return { preset: QUALITY_PRESETS[tier], isMobile };
}
