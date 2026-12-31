import React from 'react';
import { BookOpen, Moon, Sparkles, Sun, Volume2, VolumeX } from 'lucide-react';
import { GIFT_CONTENT } from '../../content/giftContent';
import { useExperience } from '../../context/ExperienceContext';

export const SafeAreaHUD: React.FC = () => {
  const {
    sceneIndex,
    isAudioMuted,
    audioStarted,
    reducedMotion,
    themeMode,
    toggleAudio,
    toggleReducedMotion,
    toggleTheme,
    jumpToLetter,
    goToScene,
  } = useExperience();

  const isLight = themeMode === 'light';

  const pillBase = isLight
    ? 'border-[#B88948]/45 bg-[#FFF9F2]/80 text-[#3B0D1D] shadow-[0_4px_18px_rgba(66,15,32,0.08)] hover:border-[#A6193C]/55 hover:bg-[#FFF5EA]'
    : 'border-champagne/30 bg-midnight/60 text-ivory/90 hover:border-champagne/75 hover:bg-burgundy/45';

  const iconAccent = isLight ? 'text-[#9E6E31]' : 'text-champagne';

  return (
    <>
      {/* Top persistent accessible controls bar */}
      <header className="safe-top safe-x pointer-events-none fixed inset-x-0 top-0 z-40 flex items-center justify-between gap-2">
        <div className="pointer-events-auto flex items-center gap-2">
          <button
            type="button"
            onClick={toggleAudio}
            aria-label={isAudioMuted || !audioStarted ? GIFT_CONTENT.controls.unmute : GIFT_CONTENT.controls.mute}
            title={isAudioMuted || !audioStarted ? GIFT_CONTENT.controls.unmute : GIFT_CONTENT.controls.mute}
            className={`inline-flex h-10 w-10 items-center justify-center rounded-full border backdrop-blur-md transition ${pillBase} ${iconAccent}`}
          >
            {isAudioMuted || !audioStarted ? (
              <VolumeX className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Volume2 className="h-4 w-4" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={isLight ? GIFT_CONTENT.controls.switchToDark : GIFT_CONTENT.controls.switchToLight}
            title={isLight ? GIFT_CONTENT.controls.switchToDark : GIFT_CONTENT.controls.switchToLight}
            aria-pressed={isLight}
            className={`inline-flex h-10 w-10 items-center justify-center rounded-full border backdrop-blur-md transition ${pillBase} ${iconAccent}`}
          >
            {isLight ? (
              <Moon className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Sun className="h-4 w-4" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={toggleReducedMotion}
            aria-pressed={reducedMotion}
            aria-label={
              reducedMotion
                ? GIFT_CONTENT.controls.reduceMotionOn
                : GIFT_CONTENT.controls.reduceMotionOff
            }
            title={
              reducedMotion
                ? GIFT_CONTENT.controls.reduceMotionOn
                : GIFT_CONTENT.controls.reduceMotionOff
            }
            className={`inline-flex h-10 items-center gap-1.5 rounded-full border px-3 text-xs backdrop-blur-md transition ${
              reducedMotion
                ? isLight
                  ? 'border-[#A6193C]/55 bg-[#A6193C]/12 text-[#5A0E24]'
                  : 'border-champagne/70 bg-burgundy/55 text-ivory'
                : pillBase
            }`}
          >
            <Sparkles className={`h-3.5 w-3.5 ${iconAccent}`} aria-hidden="true" />
            <span className="hidden sm:inline">{GIFT_CONTENT.controls.reduceMotionOff}</span>
          </button>
        </div>

        {/* Direct accessible jump to the personal letter */}
        <div className="pointer-events-auto flex items-center gap-2">
          {sceneIndex !== 5 && (
            <button
              type="button"
              onClick={jumpToLetter}
              aria-label={GIFT_CONTENT.awakening.skipToLetter}
              className={`inline-flex h-10 items-center gap-2 rounded-full border px-4 text-xs font-medium backdrop-blur-md transition sm:text-sm ${pillBase}`}
            >
              <BookOpen className={`h-3.5 w-3.5 ${iconAccent}`} aria-hidden="true" />
              <span>{GIFT_CONTENT.controls.letterShortcut}</span>
            </button>
          )}
        </div>
      </header>

      {/* Bottom RTL subtle scene progress navigation */}
      <nav
        aria-label={GIFT_CONTENT.controls.sceneNavLabel}
        className="safe-bottom pointer-events-none fixed inset-x-0 bottom-0 z-30 flex justify-center px-4"
      >
        <div
          className={`pointer-events-auto flex items-center gap-2 rounded-full border px-3.5 py-2 backdrop-blur-md transition-colors duration-300 ${
            isLight
              ? 'border-[#B88948]/45 bg-[#FFF9F2]/85 shadow-[0_8px_28px_rgba(66,15,32,0.12)]'
              : sceneIndex === 5
                ? 'border-champagne/45 bg-midnight/85 shadow-lg'
                : 'border-champagne/20 bg-midnight/55'
          }`}
        >
          {GIFT_CONTENT.scenesMeta.map((scene) => {
            const active = scene.index === sceneIndex;
            const visited = scene.index < sceneIndex;
            return (
              <button
                key={scene.id}
                type="button"
                onClick={() => goToScene(scene.index, { force: true })}
                aria-label={scene.labelAr}
                aria-current={active ? 'step' : undefined}
                title={scene.labelAr}
                className="group relative flex h-6 w-6 items-center justify-center rounded-full"
              >
                <span
                  className={`block rounded-full transition-all duration-300 ${
                    active
                      ? isLight
                        ? 'h-2.5 w-5 bg-[#A6193C] shadow-[0_0_12px_rgba(166,25,60,0.45)]'
                        : 'h-2.5 w-5 bg-champagne shadow-[0_0_12px_rgba(212,180,131,0.65)]'
                      : visited
                        ? isLight
                          ? 'h-2 w-2 bg-[#B88948] group-hover:bg-[#A6193C]'
                          : 'h-2 w-2 bg-rosepink/75 group-hover:bg-champagne'
                        : isLight
                          ? 'h-1.5 w-1.5 bg-[#3B0D1D]/28 group-hover:bg-[#3B0D1D]/55'
                          : 'h-1.5 w-1.5 bg-ivory/30 group-hover:bg-ivory/65'
                  }`}
                />
              </button>
            );
          })}
        </div>
      </nav>
    </>
  );
};
