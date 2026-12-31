# 06 — Asset Strategy

## Guiding Principle: Zero External Dependencies & Zero Licensing Risk
To keep the gift completely reliable, fast, private, and free of third-party tracking or broken links, all primary creative assets are original and self-contained:

| Asset Type | Implementation | License / Origin |
|---|---|---|
| **3D Rose Models** | High-detail procedural phyllotaxis `BufferGeometry` builder (`src/utils/roseGeometry.ts`): golden-angle spiral (`137.508°`), cupped & reflexed organic petals, micro-vein procedural bump/roughness canvas textures, curved `CatmullRomCurve3` stems, sepals, thorns, serrated veined leaves, physical dewdrops | 100% original procedural code |
| **3D Bouquet** | Composed spiral bouquet of multi-tone procedural roses (Royal Rose, Soft Rose Pink, Warm Ivory), procedural eucalyptus foliage, pleated paper cone wrap, satin champagne-gold ribbon & bow | 100% original procedural code |
| **3D Butterflies** | Sculpted paired wing meshes with custom soft-glow texture and natural wing-beat kinematics | 100% original procedural code |
| **3D Floral Heart & Petals** | `InstancedMesh` rendering 360–720 curved 3D petals (adaptive by quality preset) smoothly morphing between atmospheric drift, petal shower, and parametric 3D heart volume | 100% original procedural code |
| **Particles & Volumetric Glow** | Custom GLSL `ShaderMaterial` for shimmering golden dust motes and soft volumetric light beams | 100% original GLSL |
| **Typography** | Self-hosted via `@fontsource/aref-ruqaa`, `@fontsource/noto-naskh-arabic`, `@fontsource/ibm-plex-sans-arabic` bundled directly by Vite | SIL Open Font License (OFL) |
| **Background Music & SFX** | Original procedural Web Audio API engine (`src/services/audioEngine.ts`): felt-piano harmonic voice, warm detuned pad strings, algorithmic convolution reverb, delicate harp chimes for rose touches and transitions | 100% original synthesis |
| **Paper Textures** | Procedural subtle cotton fiber grain generated via CSS/SVG/Canvas (zero heavy PNG downloads) | 100% original |
| **Greeting Card PNG** | Generated client-side on demand via HTML5 Canvas 2D using loaded self-hosted Arabic fonts | 100% original |

## Optimization Notes
- Single shared procedural petal geometry & canvas textures cached once and reused across all instanced meshes and roses, disposed cleanly on app unmount.
- Adaptive DPR (`[1, 1.5]` on mobile/low, `[1, 2]` on high-end desktop).
- Scene-conditional rendering keeps only the active scene's heavy 3D group mounted in WebGL memory.
