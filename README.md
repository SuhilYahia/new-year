# إلى أمي — 2027 | For You, Mom — 2027

A standalone, privacy-first, interactive New Year 2027 digital gift dedicated to **سعاد محمد حسن** from **ابنكِ سهيل ❤️**.

Inspired by luxury floral atelier design, candlelit nocturnal gardens, and handwritten keepsake letters, the experience combines procedural 3D roses, custom GLSL atmospheric particles, original Web Audio felt-piano music, and refined self-hosted Arabic typography across **seven interconnected scenes**.

## Highlights
- **Seven Interactive Scenes:** Awakening → Name Written in Light → Garden of Love → Luxury Bouquet → Interactive Wax-Seal Envelope → Personal Letter (verbatim) → Eternal 3D Floral Heart & Keepsake Card Export.
- **Procedural 3D Roses & Luxury Bouquet:** Golden-angle phyllotaxis (`137.508°`), sculpted cupped & reflexed velvet petals (`MeshPhysicalMaterial` sheen + procedural micro-vein bump maps), curved stems, sepals, thorns, serrated leaves, butterflies, and champagne-gold ribbon wrapping.
- **Arabic-First & RTL:** Self-hosted **Aref Ruqaa**, **Noto Naskh Arabic**, and **IBM Plex Sans Arabic** (`@fontsource`, zero external requests), preserving connected Arabic cursive shaping everywhere.
- **Original Web Audio Soundtrack:** Gentle felt-piano arpeggios, warm ambient string pads, algorithmic reverb, and soft interaction chimes. Starts strictly after user interaction with persistent mute/unmute control.
- **Accessible & Resilient:** Reduced-motion mode, direct letter shortcut, keyboard navigation, adaptive DPR & quality presets, and a complete non-WebGL fallback preserving the full emotional narrative.
- **Privacy-First:** No backend, no tracking, no analytics, `noindex/nofollow` headers, and generic OG metadata.

## Local Development
```bash
npm install
npm run dev
npm run lint
npm run typecheck
npm run test
npm run test:e2e
npm run build
npm run preview
```

## Documentation
Complete project documentation is located under [`docs/`](./docs/):
1. `01-project-overview.md`
2. `02-creative-direction.md`
3. `03-technical-architecture.md`
4. `04-experience-storyboard.md`
5. `05-animation-system.md`
6. `06-asset-strategy.md`
7. `07-implementation-plan.md`
8. `08-testing-and-performance.md`
9. `09-deployment-guide.md`

## Deployment (Vercel)
Ready for Vercel deployment via `vercel.json` (with security & `noindex` headers). See [`docs/09-deployment-guide.md`](./docs/09-deployment-guide.md).

> **Note:** `noindex` prevents search engines from indexing a link, but does not make a publicly deployed URL private. Share privately or enable Vercel Deployment Protection if password access is needed.
