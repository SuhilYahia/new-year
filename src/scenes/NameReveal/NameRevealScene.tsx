import React from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft } from 'lucide-react';
import { MagneticButton } from '../../components/ui/MagneticButton';
import { GIFT_CONTENT } from '../../content/giftContent';
import { useExperience } from '../../context/ExperienceContext';

export const NameRevealScene: React.FC = () => {
  const { nextScene, reducedMotion, themeMode } = useExperience();
  const isLight = themeMode === 'light';

  return (
    <section
      aria-label="اسمٌ كُتب بالنور"
      className="safe-top safe-x relative flex min-h-[100dvh] w-full flex-col items-center justify-center pb-24 pt-14 text-center sm:pb-28"
    >
      {/* Subtle luminous radial aura framing the Arabic calligraphy */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute left-1/2 top-1/2 h-[380px] w-[380px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-2xl sm:h-[520px] sm:w-[520px] ${
          isLight
            ? 'bg-[radial-gradient(circle,rgba(212,180,131,0.28)_0%,rgba(232,180,194,0.22)_42%,transparent_72%)]'
            : 'bg-[radial-gradient(circle,rgba(212,180,131,0.18)_0%,rgba(166,25,60,0.14)_38%,transparent_72%)]'
        }`}
      />

      <div className="relative z-10 flex max-w-3xl flex-col items-center gap-6 px-2">
        <motion.p
          initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reducedMotion ? 0.2 : 0.8 }}
          className={`text-xs tracking-[0.22em] sm:text-sm ${
            isLight ? 'text-[#8A5D28]' : 'text-champagne/85'
          }`}
        >
          {GIFT_CONTENT.nameReveal.eyebrow}
        </motion.p>

        {/* Ornamental hairline divider */}
        <motion.div
          aria-hidden="true"
          initial={reducedMotion ? { scaleX: 1, opacity: 0.7 } : { scaleX: 0, opacity: 0 }}
          animate={{ scaleX: 1, opacity: 0.85 }}
          transition={{ duration: reducedMotion ? 0.2 : 1.0, delay: 0.15 }}
          className={`h-px w-36 bg-gradient-to-l from-transparent to-transparent sm:w-52 ${
            isLight ? 'via-[#B88948]' : 'via-champagne'
          }`}
        />

        {/* Recipient full Arabic name rendered intact to preserve natural cursive ligatures */}
        <motion.h1
          initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 22, filter: 'blur(8px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ duration: reducedMotion ? 0.2 : 1.35, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
          className={`arabic-readable text-gold-shimmer font-display text-5xl font-bold leading-[1.35] sm:text-7xl md:text-8xl ${
            isLight
              ? 'drop-shadow-[0_4px_22px_rgba(166,25,60,0.16)]'
              : 'drop-shadow-[0_6px_32px_rgba(212,180,131,0.34)]'
          }`}
        >
          {GIFT_CONTENT.nameReveal.name}
        </motion.h1>

        <motion.div
          aria-hidden="true"
          initial={reducedMotion ? { scaleX: 1, opacity: 0.7 } : { scaleX: 0, opacity: 0 }}
          animate={{ scaleX: 1, opacity: 0.85 }}
          transition={{ duration: reducedMotion ? 0.2 : 1.0, delay: 0.45 }}
          className={`h-px w-36 bg-gradient-to-l from-transparent to-transparent sm:w-52 ${
            isLight ? 'via-[#B88948]' : 'via-champagne'
          }`}
        />

        <motion.p
          initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reducedMotion ? 0.2 : 1.0, delay: reducedMotion ? 0 : 0.6 }}
          className={`arabic-readable max-w-xl font-serif text-xl leading-[1.9] sm:text-2xl md:text-[1.7rem] ${
            isLight
              ? 'rounded-2xl bg-[#FFF9F2]/65 px-4 py-1 text-[#3B0D1D] backdrop-blur-[2px]'
              : 'text-ivory/95'
          }`}
        >
          {GIFT_CONTENT.nameReveal.supporting}
        </motion.p>

        <motion.div
          initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reducedMotion ? 0.2 : 0.85, delay: reducedMotion ? 0 : 1.0 }}
          className="pt-4"
        >
          <MagneticButton onClick={nextScene} variant="secondary" reducedMotion={reducedMotion}>
            <span>{GIFT_CONTENT.nameReveal.continueCta}</span>
            <ChevronLeft
              className={`h-4 w-4 ${isLight ? 'text-[#9E6E31]' : 'text-champagne'}`}
              aria-hidden="true"
            />
          </MagneticButton>
        </motion.div>
      </div>
    </section>
  );
};
