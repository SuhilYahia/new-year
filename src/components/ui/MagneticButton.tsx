import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { useExperience } from '../../context/ExperienceContext';

interface MagneticButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  variant?: 'primary' | 'secondary' | 'ghost';
  disabled?: boolean;
  ariaLabel?: string;
  className?: string;
  type?: 'button' | 'submit';
  reducedMotion?: boolean;
}

export const MagneticButton: React.FC<MagneticButtonProps> = ({
  children,
  onClick,
  variant = 'primary',
  disabled = false,
  ariaLabel,
  className = '',
  type = 'button',
  reducedMotion = false,
}) => {
  const { themeMode } = useExperience();
  const isLight = themeMode === 'light';
  const ref = useRef<HTMLButtonElement>(null);
  const [offset, setOffset] = useState<{ x: number; y: number }>({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (reducedMotion || disabled || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const relX = (e.clientX - (rect.left + rect.width / 2)) * 0.14;
    const relY = (e.clientY - (rect.top + rect.height / 2)) * 0.14;
    setOffset({ x: Math.max(-7, Math.min(7, relX)), y: Math.max(-5, Math.min(5, relY)) });
  };

  const resetOffset = () => setOffset({ x: 0, y: 0 });

  const variantClasses =
    variant === 'primary'
      ? isLight
        ? 'bg-gradient-to-l from-[#A6193C] via-[#8F1534] to-[#5D0F27] text-[#FFF9F2] border border-[#D4B483]/85 shadow-[0_12px_34px_rgba(166,25,60,0.28)] hover:shadow-[0_16px_42px_rgba(166,25,60,0.38)]'
        : 'bg-gradient-to-l from-royal via-[#8A1433] to-burgundy text-ivory border border-champagne/55 shadow-[0_12px_40px_rgba(166,25,60,0.34)] hover:border-champagne hover:shadow-[0_16px_48px_rgba(212,180,131,0.28)]'
      : variant === 'secondary'
        ? isLight
          ? 'bg-[#FFF9F2]/85 backdrop-blur-md text-[#3B0D1D] border border-[#B88948]/55 hover:border-[#A6193C]/70 hover:bg-[#FFF3E6] shadow-[0_10px_28px_rgba(66,15,32,0.1)]'
          : 'bg-midnight/65 backdrop-blur-md text-ivory border border-champagne/40 hover:border-champagne/80 hover:bg-burgundy/45 shadow-gold'
        : isLight
          ? 'bg-transparent text-[#3B0D1D]/85 border border-[#3B0D1D]/20 hover:border-[#A6193C]/50 hover:text-[#3B0D1D]'
          : 'bg-transparent text-ivory/85 border border-ivory/15 hover:border-champagne/45 hover:text-ivory';

  return (
    <motion.button
      ref={ref}
      type={type}
      disabled={disabled}
      aria-label={ariaLabel}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={resetOffset}
      animate={reducedMotion ? { x: 0, y: 0 } : { x: offset.x, y: offset.y }}
      whileTap={reducedMotion ? undefined : { scale: 0.97 }}
      transition={{ type: 'spring', stiffness: 220, damping: 20 }}
      className={`group relative inline-flex items-center justify-center gap-2.5 overflow-hidden rounded-full px-7 py-3.5 text-sm font-medium tracking-wide transition-colors duration-300 disabled:cursor-not-allowed disabled:opacity-50 sm:px-8 sm:py-4 sm:text-base ${variantClasses} ${className}`}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-l from-transparent via-champagne/20 to-transparent transition-transform duration-700 group-hover:translate-x-full"
      />
      <span className="relative z-10 inline-flex items-center gap-2.5">{children}</span>
    </motion.button>
  );
};
