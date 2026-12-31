# 08 — Testing & Performance Strategy

## Automated Testing
### Unit & Component Tests (Vitest + Testing Library)
- Verify `giftContent.ts` preserves the exact recipient (`سعاد محمد حسن`), sender (`ابنكِ سهيل ❤️`), year (`2027`), all 8 rose phrases, and the verbatim personal letter character-for-character.
- Verify `ExperienceContext` scene navigation, transition guards, direct letter jump, envelope state reset, phrase discovery tracking, and full replay reset.
- Verify `audioEngine` never starts before user interaction and cleanly handles mute/unmute and unsupported Web Audio environments.
- Verify non-WebGL `FallbackExperience` renders the full Arabic gift message, letter, and replay/export controls.

### End-to-End Tests (Playwright)
- Desktop (`1440×900`) and Mobile (`390×844`) viewports.
- Confirm `<html lang="ar" dir="rtl">`, zero horizontal overflow, zero uncaught console errors or page errors.
- Walk through all 7 scenes via real user interactions:
  1. Scene 01 → click `ابدئي الرحلة يا أمي`
  2. Scene 02 → verify recipient name `سعاد محمد حسن` visible and advance
  3. Scene 03 → reveal rose phrase and advance
  4. Scene 04 → trigger `هذه الورود لكِ يا أمي` and advance
  5. Scene 05 → open envelope and transition into Scene 06
  6. Scene 06 → assert exact verbatim letter paragraphs and signature
  7. Scene 07 → verify `2027`, final greeting, prayer, test greeting download trigger, and replay reset back to Scene 01.
- Verify direct `الرسالة` shortcut and reduced-motion toggle.

## Performance Budgets & Adaptive Quality
| Tier | Trigger | Petals (Heart/Ambient) | DPR Cap | Post-processing |
|---|---|---|---|---|
| `high` | Desktop GPU / >=6 cores | 640 / 90 | 2.0 | Selective Bloom + Vignette |
| `medium` | Standard laptop / modern tablet | 420 / 60 | 1.5 | Selective Bloom (lighter mipmap) |
| `low` | Mobile / <=4 cores / reduced power | 240 / 36 | 1.25 | Disabled (crisp native tone mapping) |

- Clamped `useFrame` delta (`Math.min(delta, 0.05)`).
- Shared geometries and procedural textures with explicit `.dispose()`.
- Lazy-loaded WebGL `SceneCanvas` chunk separated via Vite code splitting so the Arabic greeting loads fast even on mobile connections.
