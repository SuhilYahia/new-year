import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, Flower2, Sparkles } from 'lucide-react';
import { MagneticButton } from '../../components/ui/MagneticButton';
import { GIFT_CONTENT } from '../../content/giftContent';
import { useExperience } from '../../context/ExperienceContext';

interface RoseGardenSceneProps {
  hasWebGL: boolean;
}

export const RoseGardenScene: React.FC<RoseGardenSceneProps> = ({ hasWebGL }) => {
  const { revealedRoseIndices, revealRosePhrase, nextScene, reducedMotion, themeMode } =
    useExperience();
  const isLight = themeMode === 'light';
  const [activePhraseIdx, setActivePhraseIdx] = useState<number | null>(null);

  // Sync newly clicked 3D rose into floating heartfelt phrase banner
  useEffect(() => {
    if (revealedRoseIndices.length === 0) {
      setActivePhraseIdx(null);
      return;
    }
    const latest = revealedRoseIndices[revealedRoseIndices.length - 1];
    if (typeof latest === 'number') {
      setActivePhraseIdx(latest);
    }
  }, [revealedRoseIndices]);

  const handleSelect = (idx: number) => {
    revealRosePhrase(idx);
    setActivePhraseIdx(idx);
  };

  const activePhrase =
    activePhraseIdx !== null ? GIFT_CONTENT.roseGarden.phrases[activePhraseIdx] : null;

  return (
    <section
      aria-label="حديقة الحب"
      className="safe-top safe-x relative flex min-h-[100dvh] w-full flex-col items-center justify-between pb-24 pt-16 text-center sm:pb-28"
    >
      {/* Header framing the garden without blocking 3D roses */}
      <motion.div
        initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: reducedMotion ? 0.2 : 0.8 }}
        className={`pointer-events-none relative z-10 max-w-xl space-y-2 rounded-3xl px-5 py-3 backdrop-blur-[4px] ${
          isLight
            ? 'border border-[#B88948]/35 bg-[#FFF9F2]/75 shadow-[0_8px_24px_rgba(66,15,32,0.06)]'
            : 'bg-midnight/35'
        }`}
      >
        <h2
          className={`arabic-readable font-display text-4xl font-bold sm:text-5xl ${
            isLight ? 'text-[#7A1331]' : 'text-champagne'
          }`}
        >
          {GIFT_CONTENT.roseGarden.title}
        </h2>
        <p
          className={`arabic-readable font-serif text-sm sm:text-base ${
            isLight ? 'text-[#4B1D2B]' : 'text-ivory/85'
          }`}
        >
          {GIFT_CONTENT.roseGarden.subtitle}
        </p>
        <p className={`text-xs ${isLight ? 'text-[#9E6E31]' : 'text-rosepink/90'}`}>
          {GIFT_CONTENT.roseGarden.counterLabel(
            revealedRoseIndices.length,
            GIFT_CONTENT.roseGarden.phrases.length,
          )}
        </p>
      </motion.div>

      {/* Revealed heartfelt phrase glowing softly */}
      <div className="pointer-events-none relative z-10 flex min-h-[96px] w-full max-w-lg items-center justify-center">
        <AnimatePresence mode="wait">
          {activePhrase && (
            <motion.div
              key={activePhraseIdx}
              initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 14, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -10, scale: 0.97 }}
              transition={{ duration: reducedMotion ? 0.15 : 0.45 }}
              className={`rounded-3xl border px-7 py-4 backdrop-blur-md ${
                isLight
                  ? 'border-[#B88948]/60 bg-[#FFF9F2]/90 shadow-[0_12px_40px_rgba(166,25,60,0.14)]'
                  : 'border-champagne/45 bg-midnight/75 shadow-[0_0_50px_rgba(212,180,131,0.22)]'
              }`}
            >
              <div
                className={`flex items-center justify-center gap-2 ${
                  isLight ? 'text-[#9E6E31]' : 'text-champagne'
                }`}
              >
                <Sparkles className="h-4 w-4" aria-hidden="true" />
                <p
                  className={`arabic-readable font-display text-3xl sm:text-4xl ${
                    isLight ? 'text-[#5A0E24]' : 'text-ivory'
                  }`}
                >
                  {activePhrase}
                </p>
                <Sparkles className="h-4 w-4" aria-hidden="true" />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Accessible interactive rose selector chips + continue action */}
      <div className="relative z-10 flex w-full max-w-3xl flex-col items-center gap-4">
        <div
          role="group"
          aria-label={GIFT_CONTENT.roseGarden.hintMobile}
          className="flex flex-wrap items-center justify-center gap-2 px-1"
        >
          {GIFT_CONTENT.roseGarden.phrases.map((phrase, idx) => {
            const isRevealed = revealedRoseIndices.includes(idx);
            const isActive = activePhraseIdx === idx;
            return (
              <button
                key={idx}
                type="button"
                onClick={() => handleSelect(idx)}
                aria-label={isRevealed || !hasWebGL ? phrase : `وردة ${idx + 1}`}
                aria-pressed={isRevealed}
                className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs transition-all duration-300 backdrop-blur-md sm:text-sm ${
                  isActive
                    ? isLight
                      ? 'border-[#A6193C] bg-[#A6193C] text-[#FFF9F2] shadow-[0_6px_18px_rgba(166,25,60,0.25)]'
                      : 'border-champagne bg-royal/65 text-ivory shadow-[0_0_24px_rgba(212,180,131,0.3)]'
                    : isRevealed
                      ? isLight
                        ? 'border-[#B88948]/60 bg-[#FFF3E8]/90 text-[#4B1424]'
                        : 'border-champagne/45 bg-burgundy/55 text-ivory/95'
                      : isLight
                        ? 'border-[#B88948]/35 bg-[#FFF9F2]/80 text-[#5B2B38] hover:border-[#A6193C]/55 hover:text-[#3B0D1D]'
                        : 'border-ivory/20 bg-midnight/60 text-ivory/75 hover:border-champagne/60 hover:text-ivory'
                }`}
              >
                <Flower2
                  className={`h-3.5 w-3.5 ${
                    isActive
                      ? 'text-[#F6DFB8]'
                      : isRevealed
                        ? isLight
                          ? 'text-[#A6193C]'
                          : 'text-champagne'
                        : isLight
                          ? 'text-[#B88948]'
                          : 'text-rosepink/80'
                  }`}
                  aria-hidden="true"
                />
                <span>{isRevealed || !hasWebGL ? phrase : `وردة ${idx + 1}`}</span>
              </button>
            );
          })}
        </div>

        <MagneticButton onClick={nextScene} variant="secondary" reducedMotion={reducedMotion}>
          <span>{GIFT_CONTENT.roseGarden.continueCta}</span>
          <ChevronLeft
            className={`h-4 w-4 ${isLight ? 'text-[#9E6E31]' : 'text-champagne'}`}
            aria-hidden="true"
          />
        </MagneticButton>
      </div>
    </section>
  );
};
