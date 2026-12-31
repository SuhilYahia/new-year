# 05 — Animation System

## Ownership Matrix
| Layer | Tool | Responsibilities |
|---|---|---|
| 3D Camera & Lights | GSAP Timelines | Smooth eased transitions between scene viewpoints, FOV breathing, key light intensity & color warmth shifts |
| Scene Sequencing | `ExperienceContext` + GSAP | Debounced scene changes (`isTransitioning` guard), replay reset cleanup |
| UI & Typography | Motion (`framer-motion`) | RTL line reveals, cross-dissolves, magnetic button springs, phrase popovers, editorial paragraph reveals |
| Ambient 3D Motion | R3F `useFrame` (clamped `delta <= 0.05`) | Rose petal unfurl interpolation, wind sway, instanced petal drift & heart morphing, butterfly wing oscillation, pointer parallax |
| Envelope Choreography | Sequenced React/Motion + CSS 3D | Seal lift → flap `rotateX` → letter slide-up → smooth unfold → Scene 06 handoff |

## Custom Easing Language
- **Cinematic Camera:** `power2.inOut` / `expo.out` (no jarring stops)
- **Petal Bloom:** Smooth custom cubic bezier `(0.22, 1, 0.36, 1)` with progressive inner-to-outer spiral stagger
- **UI Micro-Interactions:** Gentle damped spring (`stiffness: 180, damping: 24`)

## Memory & Lifecycle Hygiene
- Every GSAP timeline is created inside a cleanup-tracked context and killed on scene exit or replay.
- `useFrame` clamps `delta` to prevent teleporting after tab switches.
- Reduced-motion mode disables camera sweep acceleration, stops particle bursts, lowers petal drift speed, and turns transitions into calm cross-fades.
- Replay increments `replayKey`, resets camera to Scene 01 coordinates, clears discovered phrases, re-seals the envelope, and restarts gentle bloom.
