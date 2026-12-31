# 07 — Implementation Plan

## Phase 1 — Foundation
- Inspect environment (Node 24, npm 11, Git).
- Create complete `docs/` documentation suite.
- Configure `package.json`, `vite.config.ts`, `tsconfig.json`, Tailwind, ESLint, Prettier, `vercel.json`, and `index.html` (`lang="ar" dir="rtl"`, `noindex, nofollow`, generic OG tags).
- Install dependencies cleanly and verify compatibility.

## Phase 2 — Core Systems & Content
- `src/content/giftContent.ts` — Centralized recipient, sender, year, exact verbatim Arabic letter, scene copy, rose phrases, final prayer.
- `src/config/experienceConfig.ts` — Palette, quality presets, camera viewpoints, animation timings, audio settings.
- `src/context/ExperienceContext.tsx` — Centralized state with safe transition locking, replay reset, reduced-motion, direct letter access.
- `src/services/audioEngine.ts` — Original tender Web Audio API felt-piano & ambient pad engine with smooth fades and interaction chimes.
- `src/services/greetingCardExport.ts` — High-resolution Canvas 2D Arabic greeting card generator & downloader/sharer.

## Phase 3 — Creative 3D Engine & Shaders
- `src/utils/roseTextures.ts` — Procedural petal micro-vein bump, roughness, and leaf canvas textures.
- `src/utils/roseGeometry.ts` — Sculpted curved petal, leaf, sepal, wrap, and ribbon geometry generators.
- `src/shaders/` — Golden dust shader, volumetric light ray shader, subtle atmospheric gradient dome shader.
- `src/components/three/` — `ProceduralRose`, `RoseGarden3D`, `LuxuryBouquet3D`, `Butterfly3D`, `InstancedPetalSystem` (ambient drift, shower burst, 3D floral heart morph), `GoldenDust`, `SceneCanvas`.

## Phase 4 — All Seven Interactive Scenes & UI
- Reusable UI: `MagneticButton`, `AudioToggle`, `SceneProgressNav`, `AtmosphericFallback`, `ErrorBoundary`.
- Scene 01 (`Awakening`), Scene 02 (`NameReveal`), Scene 03 (`RoseGarden`), Scene 04 (`Bouquet`), Scene 05 (`Envelope`), Scene 06 (`PersonalLetter`), Scene 07 (`Finale`).

## Phase 5 — Testing, Visual Inspection & Optimization
- Unit & integration tests (Vitest) verifying exact verbatim Arabic letter, recipient/sender strings, config integrity, audio engine guards, experience context transitions/replay, and fallback rendering.
- End-to-end Playwright test verifying all 7 scenes, RTL rendering, no horizontal overflow on mobile & desktop, envelope opening, rose interactions, replay reset, greeting download trigger, zero console errors.
- Static checks: `npm run lint`, `npm run typecheck`, `npm run test`, `npm run build`.
- Live visual inspection of rendered screenshots across desktop and mobile viewports; polish lighting, contrast, framing, and Arabic typography.

## Phase 6 — Final Readiness
- Ensure all docs reflect exact shipped behavior and known notes.
- Provide clear Vercel deployment steps (without deploying publicly without approval).
