import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Download, Heart, RotateCcw } from 'lucide-react';
import { MagneticButton } from '../../components/ui/MagneticButton';
import { GIFT_CONTENT } from '../../content/giftContent';
import { useExperience } from '../../context/ExperienceContext';
import { downloadOrShareGreetingCard } from '../../services/greetingCardExport';

interface FinaleSceneProps {
  hasWebGL: boolean;
}

export const FinaleScene: React.FC<FinaleSceneProps> = ({ hasWebGL }) => {
  const { replay, reducedMotion, themeMode } = useExperience();
  const isLight = themeMode === 'light';
  const [isSaving, setIsSaving] = useState(false);
  const [toastText, setToastText] = useState<string | null>(null);

  const handleSaveMemory = async () => {
    if (isSaving) return;
    setIsSaving(true);
    try {
      await downloadOrShareGreetingCard();
      setToastText(GIFT_CONTENT.finale.savedToast);
      window.setTimeout(() => setToastText(null), 3600);
    } catch {
      setToastText('تعذر حفظ الصورة حاليًا، يرجى المحاولة مجددًا');
      window.setTimeout(() => setToastText(null), 3600);
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <section
      aria-label="الوردة الأبدية — 2027"
      className="safe-top safe-x relative flex min-h-[100dvh] w-full flex-col items-center justify-center pb-28 pt-16 text-center"
    >
      {/* Subtle radiant heart silhouette when WebGL is disabled */}
      {!hasWebGL && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 opacity-20"
        >
          <Heart className="h-72 w-72 fill-royal text-champagne sm:h-96 sm:w-96" />
        </div>
      )}

      {/* Soft translucent scrim preserving 3D floral heart visibly behind text */}
      <div
        className={`relative z-10 flex max-w-2xl flex-col items-center gap-5 rounded-[32px] border px-6 py-8 backdrop-blur-[6px] sm:px-10 sm:py-10 ${
          isLight
            ? 'border-[#B88948]/45 bg-[#FFF9F2]/76 shadow-[0_24px_70px_rgba(66,15,32,0.14)]'
            : 'border-champagne/25 bg-midnight/50'
        }`}
      >
        <motion.div
          initial={reducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: reducedMotion ? 0.2 : 1.15, ease: [0.22, 1, 0.36, 1] }}
          className={`text-gold-shimmer font-display text-6xl font-bold tracking-[0.14em] sm:text-8xl ${
            isLight
              ? 'drop-shadow-[0_0_24px_rgba(184,137,72,0.28)]'
              : 'drop-shadow-[0_0_40px_rgba(212,180,131,0.42)]'
          }`}
        >
          {GIFT_CONTENT.finale.year}
        </motion.div>

        <span
          aria-hidden="true"
          className={`h-px w-40 bg-gradient-to-l from-transparent to-transparent ${
            isLight ? 'via-[#B88948]/80' : 'via-champagne/80'
          }`}
        />

        <motion.div
          initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reducedMotion ? 0.2 : 0.95, delay: 0.25 }}
          className="space-y-2"
        >
          <h2
            className={`arabic-readable font-display text-3xl font-bold sm:text-5xl ${
              isLight ? 'text-[#3B0D1D]' : 'text-ivory'
            }`}
          >
            {GIFT_CONTENT.finale.greetingLine1}
          </h2>
          <p
            className={`arabic-readable font-serif text-xl font-medium sm:text-2xl ${
              isLight ? 'text-[#92173A]' : 'text-rosepink'
            }`}
          >
            {GIFT_CONTENT.finale.greetingLine2}
          </p>
        </motion.div>

        <motion.div
          initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reducedMotion ? 0.2 : 0.9, delay: 0.45 }}
          className="space-y-1 pt-1"
        >
          <p
            className={`arabic-readable font-display text-3xl font-bold sm:text-4xl ${
              isLight ? 'text-[#9E6E31]' : 'text-champagne'
            }`}
          >
            {GIFT_CONTENT.finale.recipient}
          </p>
          <p
            className={`arabic-readable font-display text-2xl sm:text-3xl ${
              isLight ? 'text-[#5A0E24]' : 'text-ivory'
            }`}
          >
            {GIFT_CONTENT.finale.sender}
          </p>
        </motion.div>

        <motion.p
          initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reducedMotion ? 0.2 : 0.9, delay: 0.65 }}
          className={`arabic-readable max-w-xl border-t pt-4 font-serif text-sm leading-[2] sm:text-base ${
            isLight
              ? 'border-[#B88948]/35 text-[#4B1D2B]'
              : 'border-champagne/25 text-ivory/90'
          }`}
        >
          {GIFT_CONTENT.finale.prayer}
        </motion.p>

        {/* Actions: Save Keepsake & Replay */}
        <motion.div
          initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reducedMotion ? 0.2 : 0.85, delay: 0.85 }}
          className="flex flex-wrap items-center justify-center gap-3 pt-2"
        >
          <MagneticButton
            onClick={() => void handleSaveMemory()}
            disabled={isSaving}
            reducedMotion={reducedMotion}
          >
            <Download className="h-4 w-4 text-champagne" aria-hidden="true" />
            <span>
              {isSaving ? GIFT_CONTENT.finale.savingLabel : GIFT_CONTENT.finale.saveCta}
            </span>
          </MagneticButton>

          <MagneticButton onClick={replay} variant="secondary" reducedMotion={reducedMotion}>
            <RotateCcw
              className={`h-4 w-4 ${isLight ? 'text-[#9E6E31]' : 'text-champagne'}`}
              aria-hidden="true"
            />
            <span>{GIFT_CONTENT.finale.replayCta}</span>
          </MagneticButton>
        </motion.div>
      </div>

      {/* Confirmation toast for saved greeting card */}
      <AnimatePresence>
        {toastText && (
          <motion.div
            role="status"
            aria-live="polite"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            className={`fixed bottom-20 left-1/2 z-50 flex -translate-x-1/2 items-center gap-2 rounded-full border px-5 py-2.5 text-sm shadow-gold backdrop-blur-md ${
              isLight
                ? 'border-[#B88948]/60 bg-[#FFF9F2]/95 text-[#3B0D1D]'
                : 'border-champagne/55 bg-midnight/90 text-ivory'
            }`}
          >
            <Check
              className={`h-4 w-4 ${isLight ? 'text-[#A6193C]' : 'text-champagne'}`}
              aria-hidden="true"
            />
            <span>{toastText}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
