import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { RoseEmblemSVG } from '../../components/layout/FallbackExperience';
import { MagneticButton } from '../../components/ui/MagneticButton';
import { GIFT_CONTENT } from '../../content/giftContent';
import { useExperience } from '../../context/ExperienceContext';

interface AwakeningSceneProps {
  hasWebGL: boolean;
}

export const AwakeningScene: React.FC<AwakeningSceneProps> = ({ hasWebGL }) => {
  const { startJourney, reducedMotion, themeMode } = useExperience();
  const isLight = themeMode === 'light';

  return (
    <section
      aria-label="الاستيقاظ"
      className="safe-top safe-x relative flex min-h-[100dvh] w-full flex-col items-center justify-end pb-24 text-center sm:pb-28"
    >
      {/* Lightweight rose centerpiece when WebGL is unavailable */}
      {!hasWebGL && (
        <div className="mb-auto mt-auto pt-12">
          <RoseEmblemSVG className="h-44 w-44 sm:h-56 sm:w-56" />
        </div>
      )}

      {/* Soft readability veil beneath opening copy */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-0 bottom-0 h-80 bg-gradient-to-t ${
          isLight
            ? 'from-[#FBF2EA] via-[#FBF2EA]/82 to-transparent'
            : 'from-midnight via-midnight/75 to-transparent'
        }`}
      />

      <div
        className={`relative z-10 flex max-w-2xl flex-col items-center gap-6 ${
          isLight
            ? 'rounded-[32px] bg-[#FBF2EA]/80 px-6 py-5 backdrop-blur-[5px]'
            : ''
        }`}
      >
        <motion.div
          initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reducedMotion ? 0.2 : 1.15, ease: [0.22, 1, 0.36, 1] }}
          className="space-y-3"
        >
          <p
            className={`arabic-readable font-serif text-xl leading-relaxed sm:text-2xl md:text-[1.75rem] ${
              isLight ? 'text-[#3B0D1D]' : 'text-ivory'
            }`}
          >
            {GIFT_CONTENT.awakening.lineOne}
          </p>
          <motion.p
            initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reducedMotion ? 0.2 : 1.1, delay: reducedMotion ? 0 : 0.45 }}
            className={`arabic-readable font-serif text-lg leading-relaxed sm:text-xl md:text-2xl ${
              isLight ? 'text-[#92173A]' : 'text-rosepink'
            }`}
          >
            {GIFT_CONTENT.awakening.lineTwo}
          </motion.p>
        </motion.div>

        <motion.div
          initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reducedMotion ? 0.2 : 0.9, delay: reducedMotion ? 0 : 0.85 }}
          className="flex flex-col items-center gap-3 pt-1"
        >
          <MagneticButton onClick={startJourney} reducedMotion={reducedMotion}>
            <Sparkles className="h-4 w-4 text-champagne" aria-hidden="true" />
            <span>{GIFT_CONTENT.awakening.cta}</span>
          </MagneticButton>
          <span className={`text-xs ${isLight ? 'text-[#6A3B48]/80' : 'text-ivory/55'}`}>
            {GIFT_CONTENT.awakening.audioHint}
          </span>
        </motion.div>
      </div>
    </section>
  );
};
