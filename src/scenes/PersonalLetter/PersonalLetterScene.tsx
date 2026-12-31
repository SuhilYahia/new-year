import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, Eye, Flower2 } from 'lucide-react';
import { MagneticButton } from '../../components/ui/MagneticButton';
import { GIFT_CONTENT } from '../../content/giftContent';
import { useExperience } from '../../context/ExperienceContext';

export const PersonalLetterScene: React.FC = () => {
  const { nextScene, reducedMotion, themeMode } = useExperience();
  const isLight = themeMode === 'light';
  const paragraphs = GIFT_CONTENT.personalLetter.paragraphs;

  const [visibleCount, setVisibleCount] = useState<number>(() =>
    reducedMotion ? paragraphs.length : 2,
  );

  // Progressive unhurried reveal of heartfelt paragraphs
  useEffect(() => {
    if (reducedMotion) {
      setVisibleCount(paragraphs.length);
      return;
    }
    if (visibleCount >= paragraphs.length) return;

    const timer = window.setTimeout(() => {
      setVisibleCount((prev) => Math.min(paragraphs.length, prev + 1));
    }, 950);

    return () => window.clearTimeout(timer);
  }, [paragraphs.length, reducedMotion, visibleCount]);

  const showAllNow = () => setVisibleCount(paragraphs.length);

  return (
    <section
      aria-label="الرسالة الشخصية"
      className="safe-top safe-x relative flex min-h-[100dvh] w-full flex-col items-center justify-start pb-28 pt-16 sm:pt-20"
    >
      {/* Subtle scrim isolating warm ivory letter for effortless reading */}
      <div
        aria-hidden="true"
        className={`pointer-events-none fixed inset-0 z-0 backdrop-blur-[2px] ${
          isLight ? 'bg-[#F3DDD9]/55' : 'bg-midnight/45'
        }`}
      />

      <motion.article
        initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 26, scale: 0.985 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: reducedMotion ? 0.2 : 0.95, ease: [0.22, 1, 0.36, 1] }}
        className="ivory-paper-surface relative z-10 w-full max-w-2xl rounded-[26px] border border-champagne/60 px-6 py-10 text-[#2B141A] sm:px-12 sm:py-14"
      >
        {/* Double golden ornamental corners */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-3 rounded-[18px] border border-champagne/45"
        />

        {/* Subtle botanical emblem header */}
        <div className="relative mb-8 flex flex-col items-center gap-3 text-center">
          <div className="flex h-11 w-11 items-center justify-center rounded-full border border-[#A6193C]/30 bg-[#A6193C]/10 text-[#A6193C]">
            <Flower2 className="h-5 w-5" aria-hidden="true" />
          </div>
          <p className="text-xs font-medium text-[#7A4452] sm:text-sm">
            {GIFT_CONTENT.personalLetter.headerEyebrow}
          </p>
          <span
            aria-hidden="true"
            className="h-px w-28 bg-gradient-to-l from-transparent via-[#B8905A] to-transparent"
          />
        </div>

        {/* Immediate full-text toggle while paragraphs reveal gradually */}
        {visibleCount < paragraphs.length && (
          <div className="relative mb-6 flex justify-center">
            <button
              type="button"
              onClick={showAllNow}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#A6193C]/25 bg-[#A6193C]/8 px-4 py-1.5 text-xs font-medium text-[#6A1B31] transition hover:bg-[#A6193C]/15"
            >
              <Eye className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{GIFT_CONTENT.personalLetter.showAllCta}</span>
            </button>
          </div>
        )}

        {/* Exact verbatim Arabic letter body */}
        <div className="arabic-readable relative space-y-6 font-serif text-[1.08rem] leading-[2.05] sm:text-[1.22rem] sm:leading-[2.1]">
          {paragraphs.map((item, idx) => {
            const isVisible = idx < visibleCount;
            if (!isVisible && !reducedMotion) {
              return (
                <div key={item.id} aria-hidden="true" className="opacity-0">
                  <p className="select-none">{item.text}</p>
                </div>
              );
            }

            if (item.emphasis === 'salutation') {
              return (
                <motion.h2
                  key={item.id}
                  initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: reducedMotion ? 0.15 : 0.7 }}
                  className="text-center font-display text-2xl font-bold leading-[1.6] text-[#6E122B] sm:text-3xl"
                >
                  {item.text}
                </motion.h2>
              );
            }

            if (item.emphasis === 'bold') {
              return (
                <motion.p
                  key={item.id}
                  initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: reducedMotion ? 0.15 : 0.7 }}
                  className="font-bold text-[#5A1125]"
                >
                  {item.text}
                </motion.p>
              );
            }

            if (item.emphasis === 'signature') {
              return (
                <motion.p
                  key={item.id}
                  initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: reducedMotion ? 0.15 : 0.7 }}
                  className="pt-4 text-center font-display text-3xl font-bold text-[#8A1433] sm:text-4xl"
                >
                  {item.text}
                </motion.p>
              );
            }

            if (item.emphasis === 'year') {
              return (
                <motion.p
                  key={item.id}
                  initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: reducedMotion ? 0.15 : 0.6 }}
                  className="text-center font-display text-2xl tracking-[0.14em] text-[#9A7443] sm:text-3xl"
                >
                  {item.text}
                </motion.p>
              );
            }

            return (
              <motion.p
                key={item.id}
                initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: reducedMotion ? 0.15 : 0.7 }}
                className="text-[#2E161D]"
              >
                {item.text}
              </motion.p>
            );
          })}
        </div>

        {/* Closing divider & advance button */}
        <div className="relative mt-10 flex flex-col items-center gap-5 pt-4">
          <span
            aria-hidden="true"
            className="h-px w-36 bg-gradient-to-l from-transparent via-[#B8905A]/80 to-transparent"
          />
          <MagneticButton onClick={nextScene} reducedMotion={reducedMotion}>
            <span>{GIFT_CONTENT.personalLetter.continueCta}</span>
            <ChevronLeft className="h-4 w-4 text-champagne" aria-hidden="true" />
          </MagneticButton>
        </div>
      </motion.article>
    </section>
  );
};
