import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Heart } from 'lucide-react';
import { MagneticButton } from '../../components/ui/MagneticButton';
import { ANIMATION_TIMINGS } from '../../config/experienceConfig';
import { GIFT_CONTENT } from '../../content/giftContent';
import { useExperience } from '../../context/ExperienceContext';
import { audioEngine } from '../../services/audioEngine';

type EnvelopeStage = 'sealed' | 'breaking' | 'flap-open' | 'unfolding';

export const EnvelopeScene: React.FC = () => {
  const { setEnvelopeOpened, jumpToLetter, nextScene, reducedMotion, themeMode } = useExperience();
  const isLight = themeMode === 'light';
  const [stage, setStage] = useState<EnvelopeStage>('sealed');
  const [tilt, setTilt] = useState<{ rx: number; ry: number }>({ rx: 0, ry: 0 });
  const timersRef = useRef<number[]>([]);

  const clearTimers = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  };

  useEffect(() => {
    return () => clearTimers();
  }, []);

  const openEnvelope = () => {
    if (stage !== 'sealed') return;
    setEnvelopeOpened(true);
    if (audioEngine.started && !audioEngine.muted) {
      audioEngine.playChime(1.12);
    }

    if (reducedMotion) {
      setStage('unfolding');
      const id = window.setTimeout(() => nextScene(), 380);
      timersRef.current.push(id);
      return;
    }

    setStage('breaking');
    timersRef.current.push(
      window.setTimeout(() => setStage('flap-open'), ANIMATION_TIMINGS.envelopeSealDelayMs),
      window.setTimeout(() => {
        setStage('unfolding');
        if (audioEngine.started && !audioEngine.muted) {
          audioEngine.playChime(1.28);
        }
      }, ANIMATION_TIMINGS.envelopeFlapDelayMs),
      window.setTimeout(() => nextScene(), ANIMATION_TIMINGS.envelopeAdvanceMs),
    );
  };

  const handlePointerMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reducedMotion || stage !== 'sealed') return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
    const ny = (e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);
    setTilt({ rx: -ny * 7, ry: nx * 9 });
  };

  const resetTilt = () => setTilt({ rx: 0, ry: 0 });

  const isFlapOpen = stage === 'flap-open' || stage === 'unfolding';
  const isUnfolding = stage === 'unfolding';

  return (
    <section
      aria-label="رسالة من قلبي إليكِ"
      className="safe-top safe-x relative flex min-h-[100dvh] w-full flex-col items-center justify-center gap-8 pb-24 pt-16 text-center sm:pb-28"
    >
      <motion.div
        initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: reducedMotion ? 0.2 : 0.8 }}
        className="space-y-2"
      >
        <h2
          className={`arabic-readable font-display text-4xl font-bold sm:text-5xl ${
            isLight ? 'text-[#7A1331]' : 'text-champagne'
          }`}
        >
          {GIFT_CONTENT.envelope.title}
        </h2>
        <p
          className={`arabic-readable font-serif text-sm sm:text-base ${
            isLight ? 'text-[#5C2A39]' : 'text-ivory/80'
          }`}
        >
          {stage === 'sealed'
            ? GIFT_CONTENT.envelope.subtitle
            : GIFT_CONTENT.envelope.openingStatus}
        </p>
      </motion.div>

      {/* Interactive Luxury Ivory Envelope with 3D flap & burgundy wax seal */}
      <div
        className="perspective-stage relative flex w-full max-w-[360px] items-center justify-center sm:max-w-[440px]"
        onMouseMove={handlePointerMove}
        onMouseLeave={resetTilt}
      >
        <motion.div
          animate={{
            rotateX: stage === 'sealed' ? tilt.rx : 0,
            rotateY: stage === 'sealed' ? tilt.ry : 0,
            scale: isUnfolding ? 1.05 : 1,
          }}
          transition={{ type: 'spring', stiffness: 120, damping: 18 }}
          className="preserve-3d relative h-[240px] w-full sm:h-[285px]"
        >
          {/* Ambient golden rim aura behind envelope */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-6 rounded-[28px] bg-[radial-gradient(circle,rgba(212,180,131,0.28)_0%,rgba(166,25,60,0.16)_48%,transparent_76%)] blur-2xl"
          />

          {/* Envelope base interior */}
          <div className="ivory-paper-surface absolute inset-0 overflow-hidden rounded-2xl border border-champagne/60">
            {/* Inner recessed crimson velvet liner visible as flap lifts */}
            <div
              className="absolute inset-x-0 top-0 h-[58%] opacity-90"
              style={{
                background: 'linear-gradient(180deg, #420F20 0%, #6B1430 100%)',
                clipPath: 'polygon(0 0, 100% 0, 50% 92%)',
              }}
            />
          </div>

          {/* Folded ivory letter rising gracefully out of envelope */}
          <motion.div
            animate={
              isUnfolding
                ? { y: -118, scale: 1.03, opacity: 1 }
                : isFlapOpen
                  ? { y: -38, scale: 0.98, opacity: 1 }
                  : { y: 12, scale: 0.93, opacity: 0.92 }
            }
            transition={{ duration: reducedMotion ? 0.25 : 0.95, ease: [0.22, 1, 0.36, 1] }}
            className="ivory-paper-surface absolute inset-x-5 bottom-4 top-6 z-10 flex flex-col items-center justify-center rounded-xl border border-champagne/55 px-6 text-center shadow-xl"
          >
            <span className="mb-2 h-px w-16 bg-champagne/65" aria-hidden="true" />
            <p className="arabic-readable font-display text-2xl font-bold text-[#420F20] sm:text-3xl">
              {GIFT_CONTENT.recipientName}
            </p>
            <p className="arabic-readable mt-2 font-serif text-xs text-[#6B2D3E] sm:text-sm">
              {GIFT_CONTENT.occasionTitle} • {GIFT_CONTENT.year}
            </p>
            <span className="mt-2 h-px w-16 bg-champagne/65" aria-hidden="true" />
          </motion.div>

          {/* Front pocket triangle folds (left, right, bottom) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-20 overflow-hidden rounded-2xl"
          >
            {/* Left wing */}
            <div
              className="absolute inset-0 bg-[#EFE0CC]"
              style={{
                clipPath: 'polygon(0 0, 52% 54%, 0 100%)',
                boxShadow: 'inset -1px 0 0 rgba(212,180,131,0.45)',
              }}
            />
            {/* Right wing */}
            <div
              className="absolute inset-0 bg-[#F3E5D3]"
              style={{
                clipPath: 'polygon(100% 0, 48% 54%, 100% 100%)',
              }}
            />
            {/* Bottom fold */}
            <div
              className="absolute inset-0 bg-gradient-to-t from-[#EAD8C0] to-[#FAF0E2]"
              style={{
                clipPath: 'polygon(0 100%, 50% 48%, 100% 100%)',
              }}
            />
            {/* Fine golden filigree border */}
            <div className="absolute inset-2.5 rounded-xl border border-champagne/45" />
          </div>

          {/* Animated Top Flap */}
          <motion.div
            style={{
              transformOrigin: 'top center',
              clipPath: 'polygon(0 0, 100% 0, 50% 100%)',
            }}
            animate={{ rotateX: isFlapOpen ? -172 : 0 }}
            transition={{ duration: reducedMotion ? 0.2 : 0.92, ease: [0.22, 1, 0.36, 1] }}
            className={`pointer-events-none absolute inset-x-0 top-0 h-[57%] origin-top rounded-t-2xl bg-gradient-to-b from-[#FAF1E4] to-[#E6D2B8] shadow-[0_8px_24px_rgba(0,0,0,0.22)] ${
              isFlapOpen ? 'z-0' : 'z-30'
            }`}
          />

          {/* Embossed Deep-Burgundy Wax Seal Button (dead-centered via static wrapper) */}
          <div className="absolute left-1/2 top-[53%] z-40 -translate-x-1/2 -translate-y-1/2">
            <motion.button
              type="button"
              onClick={openEnvelope}
              aria-label={GIFT_CONTENT.envelope.openCta}
              disabled={stage !== 'sealed'}
              animate={
                stage === 'sealed'
                  ? { scale: 1, opacity: 1, rotate: 0 }
                  : { scale: 1.38, opacity: 0, rotate: -16 }
              }
              whileHover={stage === 'sealed' && !reducedMotion ? { scale: 1.09 } : undefined}
              whileTap={stage === 'sealed' && !reducedMotion ? { scale: 0.94 } : undefined}
              transition={{ duration: reducedMotion ? 0.2 : 0.62, ease: 'easeOut' }}
              className="flex h-[74px] w-[74px] cursor-pointer items-center justify-center rounded-full border-2 border-champagne/75 shadow-[0_10px_28px_rgba(66,15,32,0.72),inset_0_2px_10px_rgba(255,245,232,0.28)] sm:h-[84px] sm:w-[84px]"
              style={{
                background:
                  'radial-gradient(circle at 32% 28%, #C4254B 0%, #831431 48%, #420F20 100%)',
              }}
            >
              <span className="flex h-[54px] w-[54px] items-center justify-center rounded-full border border-champagne/55 sm:h-[62px] sm:w-[62px]">
                <Heart
                  className="h-6 w-6 fill-champagne/90 text-champagne sm:h-7 sm:w-7"
                  aria-hidden="true"
                />
              </span>
            </motion.button>
          </div>
        </motion.div>
      </div>

      {/* Clear accessible buttons */}
      <div className="relative z-10 flex flex-wrap items-center justify-center gap-3 pt-4">
        <MagneticButton
          onClick={openEnvelope}
          disabled={stage !== 'sealed'}
          reducedMotion={reducedMotion}
        >
          <Heart className="h-4 w-4 text-champagne" aria-hidden="true" />
          <span>{GIFT_CONTENT.envelope.openCta}</span>
        </MagneticButton>

        <button
          type="button"
          onClick={jumpToLetter}
          className={`inline-flex items-center gap-2 rounded-full border px-5 py-3 text-xs backdrop-blur-md transition sm:text-sm ${
            isLight
              ? 'border-[#B88948]/50 bg-[#FFF9F2]/85 text-[#4B1424] hover:border-[#A6193C]/60 hover:bg-[#FFF2E4]'
              : 'border-ivory/20 bg-midnight/50 text-ivory/80 hover:border-champagne/60 hover:text-ivory'
          }`}
        >
          <BookOpen
            className={`h-3.5 w-3.5 ${isLight ? 'text-[#9E6E31]' : 'text-champagne'}`}
            aria-hidden="true"
          />
          <span>{GIFT_CONTENT.envelope.readImmediatelyCta}</span>
        </button>
      </div>
    </section>
  );
};
