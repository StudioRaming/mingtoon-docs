---
id: fur
title: Fur
sidebar_position: 8
---

# Fur

These fields belong to the baked 3D Card Coat (`MingToon Fur Cards`) and the real-time Shell Fur (`MingToon Fur`).

This page is a table for looking up values. If you want the order to turn things on in, see the [Fur guide](/guides/fur).

The headings and order follow the inspector's section names and display order exactly.

## Fur {#털-퍼}


### 3D Card Coat Fur {#털-퍼-card_coat}

| Inspector label | Property | Type | Range | Default | What it does |
|---|---|---|---|---|---|
| **Length (cm)** | `_FurBakeLength` | Float | 0.4× ~ 2.2× look default cm (Advanced 0.1× ~ 5×) | Look default | Length of a strand |
| **Density** | `_FurBakeDensity` | Float | 0.45 ~ 1.6 (Advanced 0.15 ~ 3) | 1 | Strand count |
| **Thickness** | `_FurBakeThick` | Float | 0.7 ~ 1.6 (Advanced 0.4 ~ 2.5) | 1 | Width of each strand (same count) |
| **Length mask** | `_FurLengthMask` | Texture | - | None | Black means no fur, gray means shorter |
| **Tuft shape** | `_FurToonShapeA` | Enum | Round / Spiky / Flame / Stubby / Pompom | Round | Base shape of the toon tufts (round, spiky, flame, stubby, pompom) |
| **Shape mix** | `_FurToonShapeRatio` | Float | 0 ~ 1 | 0 | How much of the spiky shape is mixed into the base shape |
| **Shadow follows fur** | `_FurShadeFollow` | Float | 0 ~ 1 | 0 | At 0 the shadow follows the mesh; at 1 it follows each tuft and strand |
| **Root darkening** | `_FurAO` | Float | 0 ~ 1 | 0.5 | How dark the root of the fur gets |
| **Color variation** | `_FurVariation` | Float | 0 ~ 1 | 0.2 | Gives each strand a slightly different brightness so the coat does not look flat |
| **Gradient** | `_FurGradientOn` | Toggle | - | Off | Colors the fur along its height from root to tip |
| **Gradient amount** | `_FurGradStrength` | Float | 0 ~ 1 | 1 | How much of the gradient is mixed into the fur color |
| **Root darkness level** | `_FurRootDark` | Float | 0 ~ 1 | 0.5 | Base level of the root shade |
| **Strand sheen** | `_FurSheen` | Float | 0 ~ 3 | 1 | A second, broader highlight shifted away from the toon specular |
| **Soft tip** | `_FurTipDitherStrength` | Float | 0 ~ 1 | 0 | Softly fades the strand tips with dithering |
| **Quality** | `_FurQuality` | Enum | High / Medium / Low | High | Cost tier of the baked fur (High, Medium, Low) |

### Shell Fur (Real-Time Shader) {#털-퍼-shell}

| Inspector label | Property | Type | Range | Default | What it does |
|---|---|---|---|---|---|
| **Length (cm)** | `_FurVector.w` | Float | 0 ~ 30 | 1 | Shell fur length in centimetres |
| **Shell layers** | `_FurLayerNum` | Enum | 1 (6 layers) / 2 (10 layers) / 3 (16 layers) | 2 (10 layers) | How many shell layers to draw (1 = 6 layers, 2 = 10 layers, 3 = 16 layers) |
| **Root darkening** | `_FurAO` | Float | 0 ~ 1 | 0.3 | How dark the root of the fur gets |
| **Gravity** | `_FurGravity` | Float | 0 ~ 1 | 0.25 | How much the fur tips droop downward with gravity |
| **Randomize** | `_FurRandomize` | Float | 0 ~ 1 | 0 | Random directional scatter across strands |
| **Cutout length** | `_FurCutoutLength` | Float | 0 ~ 1 | 0.8 | Fraction of fur length covered by the opaque cutout inner pass |
| **Length mask** | `_FurLengthMask` | Texture | - | None | Black means no fur, gray means shorter |
| **Fur mask** | `_FurMask` | Texture | - | None | Masks where fur appears (black hides fur, white shows fur) |
| **Fur strand noise** | `_FurNoiseMask` | Texture | - | None | Noise pattern texture that shapes individual fur strands |
| **Fur strand scale** | `_FurNoiseScale` | Float | 1 ~ 64 | 8 | Tiling scale of the fur strand noise pattern |
| **Fur direction (XYZ)** | `_FurVector` | Float | Four values | 0, 0, 1, 0.01 | Default object-space combing direction vector |
| **Direction map** | `_FurVectorTex` | Texture | - | None | Flow/normal map guiding local fur direction |
| **Direction map scale** | `_FurVectorScale` | Float | 0 ~ 3 | 1 | How strongly the direction map bends the fur |
| **Direction from vertex color** | `_FurVertexColorVector` | Toggle | - | Off | Reads fur combing direction from mesh vertex colors |
| **Root offset** | `_FurRootOffset` | Float | -1 ~ 1 | 0 | Surface height offset where the first shell layer begins |
| **Shell face culling** | `_FurShellCull` | Enum | Off (Two-Sided) / Front / Back | Back | Which faces the fur shell passes draw (Off = two-sided) |
| **Alpha to coverage** | `_FurAlphaToCoverage` | Toggle | - | Off | Uses MSAA alpha-to-coverage for smoother fur edges |

## Related pages

- [Fur usage guide](/guides/fur)
- [Shared Texture Slot UI](/guides/texture-modules) — the channel, remap and UV fields inside map and mask slots
- [Troubleshooting](/troubleshooting)
