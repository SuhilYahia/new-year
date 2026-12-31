import React from 'react';
import { motion } from 'framer-motion';

interface PetalOverlay2DProps {
  density?: 'low' | 'medium';
  reducedMotion?: boolean;
}

const PETALS = [
  { id: 1, x: '6%', delay: 0, dur: 15, size: 18, rot: 22, color: '#A6193C' },
  { id: 2, x: '12%', delay: 4, dur: 19, size: 14, rot: -18, color: '#E8B4C2' },
  { id: 3, x: '88%', delay: 2, dur: 17, size: 19, rot: 40, color: '#A6193C' },
  { id: 4, x: '93%', delay: 6, dur: 21, size: 15, rot: -32, color: '#D4B483' },
  { id: 5, x: '18%', delay: 8, dur: 18, size: 13, rot: 12, color: '#E8B4C2' },
  { id: 6, x: '82%', delay: 1, dur: 16, size: 16, rot: -25, color: '#A6193C' },
  { id: 7, x: '4%', delay: 10, dur: 20, size: 15, rot: 30, color: '#FFF5E8' },
  { id: 8, x: '95%', delay: 9, dur: 18, size: 14, rot: 18, color: '#E8B4C2' },
];

export const PetalOverlay2D: React.FC<PetalOverlay2DProps> = ({
  density = 'medium',
  reducedMotion = false,
}) => {
  if (reducedMotion) return null;
  const list = density === 'low' ? PETALS.slice(0, 4) : PETALS;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {list.map((p) => (
        <motion.svg
          key={p.id}
          viewBox="0 0 24 32"
          style={{ left: p.x, width: p.size, height: p.size * 1.3 }}
          className="absolute -top-10 opacity-45"
          initial={{ y: -40, x: 0, rotate: p.rot }}
          animate={{
            y: ['0vh', '112vh'],
            x: [0, 26, -18, 12],
            rotate: [p.rot, p.rot + 120, p.rot + 210],
          }}
          transition={{
            duration: p.dur,
            repeat: Infinity,
            delay: p.delay,
            ease: 'linear',
          }}
        >
          <path
            d="M12 2C18 8 22 15 19 23C17 28 13 30 12 30C11 30 7 28 5 23C2 15 6 8 12 2Z"
            fill={p.color}
            fillOpacity="0.62"
          />
        </motion.svg>
      ))}
    </div>
  );
};
