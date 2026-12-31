import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Rotate3d } from 'lucide-react';
import { RoseEmblemSVG } from '../../components/layout/FallbackExperience';
import { MagneticButton } from '../../components/ui/MagneticButton';
import { GIFT_CONTENT } from '../../content/giftContent';
import { useExperience } from '../../context/ExperienceContext';

interface BouquetSceneProps {
  hasWebGL: boolean;
  isGivingBouquet: boolean;
  onGiveBouquet: () => void;
}

export const BouquetScene: React.FC<BouquetSceneProps> = ({
  hasWebGL,
  isGivingBouquet,
  onGiveBouquet,
}) => {
  const { reducedMotion, themeMode } = useExperience();
  const isLight = themeMode === 'light';

  return (
    <section
      aria-label="باقة تفوق الكلمات"
      className="safe-top safe-x relative flex min-h-[100dvh] w-full flex-col items-center justify-between pb-24 pt-16 text-center sm:pb-28"
    >
      {/* Subtle eyebrow above bouquet */}
      <motion.div
        initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: reducedMotion ? 0.2 : 0.85 }}
        className="pointer-events-none relative z-10 flex flex-col items-center gap-1.5"
      >
        <h2
          className={`arabic-readable font-display text-4xl font-bold sm:text-5xl ${
            isLight ? 'text-[#7A1331]' : 'text-champagne'
          }`}
        >
          {GIFT_CONTENT.bouquet.eyebrow}
        </h2>
        {hasWebGL && (
          <p
            className={`inline-flex items-center gap-1.5 text-xs ${
              isLight ? 'text-[#6A3B48]' : 'text-ivory/65'
            }`}
          >
            <Rotate3d
              className={`h-3.5 w-3.5 ${isLight ? 'text-[#9E6E31]' : 'text-champagne/80'}`}
              aria-hidden="true"
            />
            <span>{GIFT_CONTENT.bouquet.rotateHint}</span>
          </p>
        )}
      </motion.div>

      {/* Lightweight fallback visual when WebGL is disabled */}
      {!hasWebGL && (
        <div className="my-auto">
          <RoseEmblemSVG className="h-48 w-48 sm:h-60 sm:w-60" />
        </div>
      )}

      {/* Readability gradient scrim at bottom */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-0 bottom-0 h-72 bg-gradient-to-t ${
          isLight
            ? 'from-[#FBF2EA] via-[#FBF2EA]/82 to-transparent'
            : 'from-midnight via-midnight/75 to-transparent'
        }`}
      />

      {/* Message & gift action below the centerpiece bouquet */}
      <div className="relative z-10 flex max-w-2xl flex-col items-center gap-5">
        <motion.p
          initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reducedMotion ? 0.2 : 0.9, delay: 0.25 }}
          className={`arabic-readable font-serif text-xl leading-[1.85] sm:text-2xl md:text-[1.7rem] ${
            isLight ? 'text-[#3B0D1D]' : 'text-ivory'
          }`}
        >
          {GIFT_CONTENT.bouquet.message}
        </motion.p>

        <motion.div
          initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reducedMotion ? 0.2 : 0.85, delay: 0.5 }}
        >
          <MagneticButton
            onClick={onGiveBouquet}
            disabled={isGivingBouquet}
            reducedMotion={reducedMotion}
          >
            <Heart className="h-4 w-4 fill-champagne/80 text-champagne" aria-hidden="true" />
            <span>{GIFT_CONTENT.bouquet.cta}</span>
          </MagneticButton>
        </motion.div>
      </div>
    </section>
  );
};
