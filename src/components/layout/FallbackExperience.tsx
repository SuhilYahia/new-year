import React from 'react';
import { motion } from 'framer-motion';

/**
 * Refined 2D rose blossom emblem used in the lightweight WebGL fallback
 * and delicate letter ornamentations.
 */
export const RoseEmblemSVG: React.FC<{ className?: string }> = ({ className = 'h-36 w-36' }) => (
  <svg viewBox="0 0 180 180" fill="none" className={className} aria-hidden="true">
    <defs>
      <radialGradient id="roseGlowBg" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#A6193C" stopOpacity="0.38" />
        <stop offset="65%" stopColor="#420F20" stopOpacity="0.18" />
        <stop offset="100%" stopColor="#080609" stopOpacity="0" />
      </radialGradient>
      <linearGradient id="petalRich" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#D6335A" />
        <stop offset="55%" stopColor="#A6193C" />
        <stop offset="100%" stopColor="#420F20" />
      </linearGradient>
      <linearGradient id="petalSoft" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#FFF5E8" stopOpacity="0.9" />
        <stop offset="45%" stopColor="#E8B4C2" stopOpacity="0.85" />
        <stop offset="100%" stopColor="#A6193C" stopOpacity="0.9" />
      </linearGradient>
    </defs>

    <circle cx="90" cy="90" r="82" fill="url(#roseGlowBg)" />
    <motion.g
      initial={{ scale: 0.92, rotate: -6 }}
      animate={{ scale: 1, rotate: 0 }}
      transition={{ duration: 1.8, ease: 'easeOut' }}
    >
      <ellipse cx="90" cy="64" rx="28" ry="38" fill="url(#petalRich)" />
      <ellipse cx="116" cy="84" rx="28" ry="36" transform="rotate(66 116 84)" fill="url(#petalRich)" opacity="0.92" />
      <ellipse cx="64" cy="84" rx="28" ry="36" transform="rotate(-66 64 84)" fill="url(#petalRich)" opacity="0.92" />
      <ellipse cx="106" cy="112" rx="26" ry="34" transform="rotate(138 106 112)" fill="url(#petalRich)" opacity="0.88" />
      <ellipse cx="74" cy="112" rx="26" ry="34" transform="rotate(-138 74 112)" fill="url(#petalRich)" opacity="0.88" />
      <ellipse cx="90" cy="88" rx="24" ry="26" fill="#700E28" />
      <path
        d="M90 66C106 66 116 80 110 95C104 109 82 112 72 99C64 88 73 72 88 73C98 74 103 84 96 92C91 98 83 95 84 87"
        stroke="url(#petalSoft)"
        strokeWidth="3.2"
        strokeLinecap="round"
        fill="none"
      />
      <circle cx="90" cy="89" r="6" fill="#E8B4C2" fillOpacity="0.45" />
    </motion.g>
  </svg>
);

/**
 * Lightweight serene ambient background rendered when WebGL is unavailable or lost.
 */
export const AtmosphericFallbackBg: React.FC<{ isLight?: boolean }> = ({ isLight = false }) => (
  <div
    aria-hidden="true"
    className="pointer-events-none fixed inset-0 z-0 overflow-hidden transition-all duration-500"
    style={{
      background: isLight
        ? 'radial-gradient(circle at 50% 34%, #FFFBF5 0%, #F7E8E5 52%, #EED5D3 100%)'
        : 'radial-gradient(circle at 50% 34%, rgba(66, 15, 32, 0.72) 0%, rgba(20, 7, 13, 0.92) 48%, #080609 100%)',
    }}
  >
    <div
      className={
        isLight
          ? 'absolute inset-0 bg-[radial-gradient(ellipse_at_25%_20%,rgba(212,180,131,0.22),transparent_48%)]'
          : 'absolute inset-0 bg-[radial-gradient(ellipse_at_25%_20%,rgba(212,180,131,0.12),transparent_48%)]'
      }
    />
    <div
      className={
        isLight
          ? 'absolute inset-0 bg-[radial-gradient(ellipse_at_78%_75%,rgba(166,25,60,0.08),transparent_52%)]'
          : 'absolute inset-0 bg-[radial-gradient(ellipse_at_78%_75%,rgba(166,25,60,0.16),transparent_52%)]'
      }
    />
    <div className="cinematic-vignette absolute inset-0" />
  </div>
);
