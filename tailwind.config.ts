import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        midnight: '#080609',
        burgundy: '#420F20',
        royal: '#A6193C',
        champagne: '#D4B483',
        rosepink: '#E8B4C2',
        ivory: '#FFF5E8',
      },
      fontFamily: {
        display: ['"Aref Ruqaa"', '"Noto Naskh Arabic"', 'serif'],
        serif: ['"Noto Naskh Arabic"', 'Georgia', 'serif'],
        sans: ['"IBM Plex Sans Arabic"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        gold: '0 0 36px rgba(212, 180, 131, 0.18)',
        rose: '0 0 48px rgba(166, 25, 60, 0.28)',
        paper: '0 30px 90px rgba(0, 0, 0, 0.65), 0 0 0 1px rgba(212, 180, 131, 0.28)',
      },
    },
  },
  plugins: [],
};

export default config;
