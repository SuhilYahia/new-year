# 03 — Technical Architecture

## Directory Structure
```text
for-you-mom-2027/
├── public/
│   ├── images/              # Favicon / generic OG SVG
│   └── audio/               # Reserved note (score is synthesized via Web Audio API)
├── src/
│   ├── app/                 # Experience shell, ErrorBoundary, WebGL detection
│   ├── components/
│   │   ├── ui/              # MagneticButton, AudioToggle, ProgressNav, LetterShortcut
│   │   ├── three/           # ProceduralRose, Bouquet, RoseGarden, FloralHeart, Particles, Butterflies, SceneCanvas
│   │   ├── effects/         # PetalBurstOverlay, AtmosphericOverlay
│   │   └── layout/          # SafeAreaHUD, FallbackExperience
│   ├── scenes/
│   │   ├── Awakening/
│   │   ├── NameReveal/
│   │   ├── RoseGarden/
│   │   ├── Bouquet/
│   │   ├── Envelope/
│   │   ├── PersonalLetter/
│   │   └── Finale/
│   ├── animations/          # GSAP camera choreography & easing constants
│   ├── shaders/             # Custom GLSL (atmospheric glow, volumetric rays, golden dust, heart shimmer)
│   ├── hooks/               # useQualityPreset, useReducedMotion, useWebGLSupport, useAudio
│   ├── context/             # ExperienceContext (single source of truth for scene, audio, quality, replay)
│   ├── services/            # audioEngine (Web Audio API), greetingCardExport (Canvas 2D PNG)
│   ├── config/              # Centralized typed config (colors, quality presets, audio, animation)
│   ├── content/             # Centralized Arabic content (recipient, sender, year, exact letter, phrases)
│   ├── styles/              # Tailwind + custom CSS tokens, paper textures, RTL helpers
│   ├── types/               # Strict TypeScript interfaces
│   ├── utils/               # Procedural geometry math, canvas texture generators, WebGL detection
│   └── tests/               # Vitest unit/component tests + Playwright E2E specs
├── docs/
├── index.html
├── vite.config.ts
├── tsconfig.json
├── vercel.json
└── package.json
```

## Animation Ownership (No Conflicts)
- **GSAP:** Continuous Three.js camera choreography, lighting rig transitions, scene bloom timelines, and envelope unfolding sequence timelines.
- **Motion (`framer-motion`):** DOM/UI transitions, text reveals, interactive cards, modal/overlay entrances, and magnetic button micro-interactions.
- **R3F `useFrame`:** Organic per-frame ambient motion (gentle breeze sway, petal float, particle morphing, butterfly wing beats, bouquet pointer parallax).

## State Management
A single `ExperienceContext` manages:
- `currentScene` (`0..6`)
- `isTransitioning` (prevents overlapping/duplicate triggers)
- `hasStarted` (gates audio playback and Scene 01 → 02 journey)
- `isAudioMuted` / `audioReady`
- `reducedMotion` (honors OS `prefers-reduced-motion` plus manual toggle)
- `qualityPreset` (`high | medium | low`)
- `revealedPhrases` (tracks interacted roses in Scene 03)
- `isEnvelopeOpened` (tracks Scene 05 wax seal → open → letter sequence)
- `replayKey` (cleanly resets timelines, particles, interactions, and scroll state without reloading)
- `directLetterMode` (instant accessible jump to Scene 06)

## Fallback & Resilience
- `WebGLContextLoss` listener triggers graceful switch to the refined 2D atmospheric fallback without losing the Arabic story or letter.
- React `ErrorBoundary` around the 3D canvas catches unexpected GPU/driver failures and falls back seamlessly.
- All geometries, materials, and procedural `CanvasTexture` instances are explicitly disposed on unmount.
