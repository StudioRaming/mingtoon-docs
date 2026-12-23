---
id: detail-maps
title: Detail Maps
sidebar_position: 7
---

# Detail Maps & Surface Materials

> This page covers **0.1.18 Detail Maps (`Effects` tab)** together with **Additional Texture, Normal Maps, MatCap, PBR, and Region Masks (`Basic` / `Material` tabs)** in one place.
> Read it when you want to layer skin pores, veins, sequins, leather, or fabric grain, or fine-tune MatCap gloss and emission.

## Detail Maps (0.1.18, `Effects` tab) {#디테일-맵-0118}

Adds fine surface detail such as skin pores, veins, sequins, leather grain, and woven fabric—with **albedo, normal, and roughness/smoothness modulation**—in a single slot. Each slot uses **one shared mask**, keeping your texture budget lean.

![Comparison of the 5 Detail Maps factory presets](/img/guides/detail-maps-03-presets.png)

### Try it in 30 seconds (5 factory presets)

1. Select a material and open the **Detail Maps** section in the **Effects** tab.
2. Pick a factory preset from the **Preset** dropdown at the top:
   - `SkinPores` · `Veins` · `Sequins` · `Leather` · `Fabric`
3. If needed, assign 1 texture to the **Mask** slot to restrict it to specific areas.

![Detail Maps inspector card and settings layout](/img/guides/detail-maps-06-inspector-card.png)

### Visibility conditions (Fresnel, Light Gate, MatCap Mask, Distance)

Instead of painting detail uniformly across the whole surface, you can reveal it naturally with **angle, light, and distance conditions**.

| Condition | What it does | Tip |
|---|---|---|
| **Fresnel Mode** | `Off` / `Outside Rim` (edges) / `Inside Center` (front-facing) | Useful for showing pores or veins only at certain viewing angles |
| **Light Gate** | `Lit Only` / `Shadow Only` / `Specular Angle` | At **Amount (Strength)** `1.0`, it appears only in that region; below `1.0`, it stays faint overall and stronger in that region |
| **MatCap Brightness Mask** | Uses only the bright portion of a MatCap image as the mask | Threshold and softness update live in the left preview |
| **Distance Fade** | Keeps detail visible up close and fades it out smoothly with distance | Prevents shimmering on pores and fabric grain from far away |

![Comparison of 3 Detail Maps visibility conditions](/img/guides/detail-maps-04-conditions.png)

### Blend modes and channel layout

- **Detail Albedo:** Choose Normal, Multiply, Add, Screen, Color, or Overlay blend modes.
- **Detail Normal:** Tune micro-relief strength independently.
- **Detail Roughness/Smoothness:** Modulate gloss using `Albedo Alpha`, `Albedo Luminance`, or `Constant` as the source.
- **1 shared mask:** Albedo, normal, and roughness share one mask per slot instead of requiring separate mask textures.

---

## MatCap Brightness Threshold & Softness (`Material` tab) {#매트캡-밝기-경계}

Starting in 0.1.18, the existing **MatCap layers** also include **Brightness Threshold** and **Softness** sliders. You can isolate only the highlights above a chosen brightness in your MatCap texture, and the result updates live in the left preview card.

![Comparison of MatCap layer brightness threshold at 0.0 / 0.4 / 0.72](/img/guides/detail-maps-05-matcap-threshold.png)

---

## Existing Layer Modules (Additional Texture, Normal Maps, MatCap)

| Module | Location (0.1.18) | Enable switch | Layer count field | Maximum |
|---|---|---|---|---|
| Additional Texture | **Basic** tab | **Enable Surface Stack** | **Surface Stack Layer Count** | 10 |
| Normal Maps | **Material** tab | **Enable Normal Layers** | **Normal Layer Count** | 5 |
| MatCap | **Material** tab | **Enable MatCap Layers** | **MatCap Layer Count** | 5 |

![A pattern placed in Additional Texture layer 01, layered over the outfit](/img/guides/detail-maps-01-surface-stack.png)

## How to turn them on — all three modules follow the same order {#켜는-법--세-모듈이-모두-같은-순서}

1. Turn on the module's enable switch.
2. Raise the layer count to the number you need.
3. Put a map into that numbered slot and set its strength.

| Module | Enable switch | Layer count field | Maximum |
|---|---|---|---|
| Additional Texture | **Enable Surface Stack** | **Surface Stack Layer Count** | 10 |
| Normal Maps | **Enable Normal Layers** | **Normal Layer Count** | 5 |
| MatCap | **Enable MatCap Layers** | **MatCap Layer Count** | 5 |

:::danger[You added a map but nothing shows]
Slots past the layer count are skipped entirely.
The result is the same when strength or opacity is 0.
:::

The layer count list only shows 0 to 2 at first.

To use more, press the **Use More Layers (up to N)** button next to the list.

N differs per module. Surface stack is 10, normal is 5, matcap is 5.

## Values you will touch often

| Inspector label | What it changes | Suggested starting value | Raise it / lower it |
|---|---|---|---|
| **Opacity** | How much one additional texture is layered on | 1 | Lower it and the color below shows through; at 0 the slot is not evaluated |
| **Normal Intensity** | How strong the bumps look | 1 | Raise it and the relief is exaggerated; at 0 it goes flat |
| **Strength** | The gloss amount of one matcap | Leave at default (0.74) | Raise it and it turns shiny; at 0 the slot is not evaluated |
| **Smoothness** | How tightly the reflection gathers | Leave at default (0.5) | Raise it and highlights shrink to points |
| **Specular Intensity** | The strength of all PBR reflection | Leave at default (1) | At 0 the highlights and environment reflection both disappear |
| **Intensity** (Toon Specular) | The brightness of the cel highlight | Leave at default (0.5) | Raise it and it burns out to white |
| **Occlusion Intensity** | How much the occlusion map darkens | 1 | At 0 adding a map changes nothing |

Every field and its range is in the [Detail Maps reference](/reference/detail-maps).

## Two ways to make gloss

### PBR Surface {#pbr-표면}

Use this when you need physical reflection, like metal, enamel or wet lips.

Turn on **Enable PBR Surface** and choose a **Workflow**.

Metallic builds the reflection color from **Metallic**; Specular specifies the color directly.

Turn on **Use Packed Mask** to read per channel from a single texture (default layout: R=Metallic, G=AO, A=Smoothness). If your maps are separate grayscale textures, place them into the **Separate Maps** cards to auto-pack `_MaskMap`, with unified **Studio Reflection** fallback for dark scenes.

:::caution[If you turn Use Packed Mask off]
Every channel and invert setting below is ignored.
Only the metallic and smoothness slider values are used.
:::

### Gloss (Toon Specular) {#툰-스페큘러}

This adds only a light-direction highlight without turning on all of PBR.

It suits hair, eyes and the thin sheen on cloth.

Turn on **Enable Toon Specular** and choose a **Mode**.

Isotropic makes a round highlight, like an eye or a metal button.

Anisotropic makes a long flowing band, like hair.

Shape it with **Threshold** and **Softness**.

#### A different highlight color per area {#하이라이트-색을-부위마다-다르게}

Change **Highlight Color Source** to `Mask Texture Color`.

The RGB colors you painted into the mask then become the highlight colors.

**Mask Color Amount** sets how much is mixed in.

The mask is already being read, so this costs no extra texture read.

## Region Mask {#영역-마스크}

Split the areas inside one material into four RGBA regions and adjust each separately.

1. Turn on **Enable Region Mask**.
2. Assign grayscale masks to up to 4 **PBR Region Layers** (auto-packed into `_RegionMask`) or plug in a ready-made RGBA mask directly.
3. Tune per-region metallic, roughness, and specular adjustments independently.

:::caution[There has to be something to adjust]
The region mask adjusts surface response.
If PBR Surface and Toon Specular are both off, nothing happens.
:::

![Four RGBA channels of a region mask dividing an outfit into cloth, leather, metal and label](/img/guides/detail-maps-02-region-mask.png)

## Glow and sparkle {#발광과-반짝임}

Turn on **Enable Emission** and set the map, color and intensity.

If **Emission Color** is black, it will not glow even with a map.

For **Enable Glitter**, set **Color** first and then **Intensity**.

### Changing the particle shape {#입자-모양-바꾸기}

Turn on **Enable Shape Map** and put a texture into **Shape Map**.

`Textures/Glitter/` contains 6 shapes such as stars and hearts.

**Shape Channel** defaults to A; use R or luminance for black-and-white images.

To stand a directional shape upright, lower **Rotation Randomize** to 0.

## Master Adjust and performance distance {#마스터-조정과-성능-거리}

**Performance Distance (m)** and **Performance Distance Scale** are shader features.

You can always edit them without the paid add-on.

The boundary is the two values multiplied, and beyond it only basic shading remains.

The rest of the Master Adjust rows come from Ming Light Controller.

## Normal Map Shadow {#노멀맵-그림자}

Find this inside **Normal Maps** in the **Material** tab. Normal layers must be enabled.
Use it to control relief shading separately from the form-shadow boundary.

1. Enable a normal layer, assign a map and set its strength.
2. Enable **Normal Map Shadow Enabled** inside the normal-map settings.
3. Choose Light or Light-independent (Cavity) for **Shading Mode**.
4. **Shade Strength** controls amount and sensitivity together in lit areas and shadows. **Softness** sets the boundary.

**Brighten Raised Relief** lifts relief raised toward the main light toward the lit color in Light mode.
It applies in both lit areas and shadows; already fully lit areas stay unchanged.
It runs in the main-light composition path, so BRP does not apply it again for each additional light.
Shade Strength 0 removes both relief shading and brightening.

Per-layer **Main Shadow Influence** controls the form-shadow boundary, while **Normal Map Shadow Influence** controls relief shading.
Both sliders are hidden while the module is off, with their saved values preserved.
**Keep Normal Maps Out of the Form Shadow (Recommended)** sets Main Shadow Influence to 0 on layers 01–05 once.
It is not automatic and can be undone.
With Custom Shade Color off, shading follows the first or unified shadow color. Shadow color must also be enabled.

## Common problems

| Symptom | Cause | Fix |
|---|---|---|
| Added a map but it does not show | The layer count is lower than that slot number | Raise the layer count |
| No highlight at all | Specular Intensity is 0 | Set Specular Intensity back to 1 |
| The glow does not show | Emission Color is black | Raise the color closer to white |

## More detail

- [Detail Maps reference](/reference/detail-maps) — every field and range
- [Shared Texture Slot UI](/guides/texture-modules) — mask, HSVG and UV controls
- [Tiled Material Composer](/guides/tiled-materials) — region masks from one window
