# 02 — Creative Direction

## Concept: A Thousand Roses for My Mother
Inspired by haute-couture floral atelier design, candlelit nocturnal gardens, luxury cotton stationery, and handwritten keepsake letters.

## Emotional Register
- Unconditional love and filial gratitude
- Warmth, stillness, and spiritual peace
- Dignified elegance (never loud, garish, or cliché)
- Quiet anticipation and blessing for 2027

## Color Palette
| Token | Hex | Role |
|---|---|---|
| Midnight Black | `#080609` | Primary nocturnal canvas, vignette depth |
| Deep Burgundy | `#420F20` | Ambient haze, wax seal, velvet shadow tone |
| Royal Rose | `#A6193C` | Hero rose petals, focal warmth |
| Champagne Gold | `#D4B483` | Dust motes, borders, ribbon, illuminated accents |
| Soft Rose Pink | `#E8B4C2` | Secondary bouquet roses, highlights, delicate glow |
| Warm Ivory | `#FFF5E8` | Editorial letter paper, primary high-contrast typography |

## Typography System (Self-Hosted, SIL OFL)
- **Aref Ruqaa** — Poetic decorative Arabic headings, recipient name reveal, year `2027`, keepsake card display lines.
- **Noto Naskh Arabic** — Long-form emotional storytelling, the verbatim personal letter, prayers, and rose phrases (generous `1.95` line-height for effortless Arabic reading).
- **IBM Plex Sans Arabic** — Minimal interface controls, navigation chips, audio toggle, accessibility actions.

### Arabic Shaping Rules
- Never split Arabic words into per-letter `<span>` elements (which breaks cursive contextual joining).
- Animate full lines, phrases, opacity masks, soft vertical drift, and subtle light sweeps.
- Keep `dir="rtl"` and `lang="ar"` on `<html>`.
- Isolate numeric/Latin tokens safely where needed without disrupting RTL flow.

## Lighting & Material Philosophy
- Velvet-textured PBR petals (`MeshPhysicalMaterial` with `sheen`, `sheenRoughness`, procedural micro-vein bump/roughness canvas maps, subtle base-to-tip vertex color gradients, delicate dewdrops).
- Key warm champagne spotlight from above-front-right, deep burgundy rim/fill from rear-left, soft rose bounce light beneath petals.
- Controlled selective bloom (`luminanceThreshold` kept high so ivory typography stays crisp and never smears).
- Gentle filmic vignette and organic golden bokeh dust motes.
