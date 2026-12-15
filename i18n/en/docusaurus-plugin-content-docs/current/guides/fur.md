---
id: fur
title: Fur
sidebar_position: 7.5
description: How to use real-time Shell Fur (MingToon Fur), 1-click 3D Card Coat (MingToon Fur Cards), and lilToon Fur conversion.
---

# Fur

> This page explains how to enable the **Fur** module for real-time **Shell Fur** or a baked **3D Card Coat**.
> See the [Fur property reference](/reference/fur) for the full table of properties.

## Two ways to render fur {#두-가지-방식-비교}

MingToon provides two fur approaches depending on what your mesh needs.

| | Shell Fur (Real-Time Shader) | 3D Card Coat |
|---|---|---|
| **Shaders** | `MingToon Fur BRP/URP Cutout` · `Transparent` | `MingToon Fur Cards BRP/URP` |
| **How it works** | Stacks real-time shell layers (6 · 10 · 16 layers) on the mesh without baking | Bakes 3D fur cards and strand meshes under a `FurCoat` child using one of 18 factory recipes |
| **Best for** | Preserving `lilToon` Fur conversion results, short plush trim, hats, collars | Silhouette-rich pompoms, long strands, and stylized toon tufts |
| **Cost profile** | Fragment cost proportional to **Shell layers** | Geometry cost based on baked triangle count and **Quality** (`High` / `Medium` / `Low`) |

![Side-by-side comparison of Shell Fur and 3D Card Coat silhouettes](/img/guides/fur-01-shell-vs-card.png)

:::note[Core vs. URP Add-on packaging]
BRP fur shaders (`MingToon Fur BRP Cutout·Transparent`, `MingToon Fur Cards BRP`) ship in the Core package.
URP fur shaders ship in the **URP Add-on** package. Running Fur conversion in a URP project without the URP Add-on leaves materials untouched and displays an install notice.
:::

## Adding a 3D Card Coat {#입체-털-붙이기}

You can bake a 3D Card Coat onto any plain MingToon material in one click.

1. Open the **Fur** section in the material Inspector (Simple mode or Full mode → **Materials & Gloss**).
2. Pick a preset from the **Add fur** dropdown (`Pick a look...`).
3. MingToon immediately creates the `FurCoat` child object and bakes the coat meshes for that recipe.

:::tip[When mesh Read/Write is disabled]
Baking card coats requires readable mesh geometry. If the model's Read/Write setting is off, the Inspector shows an inline **Enable Read/Write and re-bake** button alongside the diagnostic message.
:::

### 18 factory look recipes {#카드-코트-룩}

- **Plush & pompom:** `Pompom`, `Dense Plush`, `Short Velvet`, `Long Silky`, `Cotton Ball`, `Soft Plush White`, `Pattern Dense`
- **Toon tufts:** `Spiky`, `Round Tufts`, `Spiky + Round`, `Toon Hard 2-Tone`, `Toon Soft 2-Tone`, `Toon Gradient`, `Spiky + Round, Soft Tips`, `Cartoon Plush`, `Pattern Tufts`
- **Gradient bands:** `Gradient Band Fade`, `Gradient Band Contrast`

![Overview of the 18 factory Card Coat recipes](/img/guides/fur-02-card-recipes.png)

### Card Coat controls you will touch often {#자주-만지는-카드-코트-항목}

- **Length (cm)** / **Tuft size (cm)** · **Density** · **Thickness** — Re-bakes the coat automatically after you pause dragging. Expanding **Advanced** widens the slider ranges.
- **Length mask** & **Vertex Paint Length/Comb** — Black hides fur and gray bakes shorter strands. You can also paint strand length and comb direction directly in Scene view, or attach `MingToonFurContactPress` so overlapping clothing automatically presses strands shorter.
- **Tuft shape** · **Shape mix** — On toon looks, choose `Round`, `Spiky`, `Flame`, `Stubby`, or `Pompom` and blend in spiky tips.
- **Shadow follows fur** — `0` follows the base mesh normal; `1` follows individual fur tufts and strands.
- **Root darkening** · **Variation** · **Fur gradient** · **Gradient amount** — Controls coat depth, per-strand brightness variation, and root-to-tip ramps.
- **Advanced** — Exposes **Root darkness level**, **Strand sheen**, **Soft tip**, and **Quality** (`High` / `Medium` / `Low`).
- **Remove fur** — Removes the baked `FurCoat` child objects and meshes in one Undo step.

:::info[Shared module sync & FurCoat child selection]
While a material has fur, shared modules (**Base Surface**, **Form Shadow**, **Toon Specular**, **Rim Light**, **Edge Rim**, **Backlight**, **Normal Outline**) show a hint line under their title and drive the fur automatically. If you select the `FurCoat` child object directly, the Inspector provides a **Select Source Material** button to jump back to the garment material.
:::

## Using Shell Fur (Real-Time Shader) {#쉘-털-쓰기}

Selecting a material using `MingToon Fur BRP/URP Cutout` or `Transparent` opens the Shell Fur **Fur** panel in both Simple and Full Inspector views.

![Shell Fur Inspector panel](/img/guides/fur-03-inspector-panel.png)

- **Length (cm)** — Adjusts shell length in world centimetres. When converted from a scaled skinned mesh (such as ×100 FBX), scale compensation keeps the slider in world length and displays `Mesh scale ×N applied`.
- **Shell layers** — Choose `1 (6 layers)`, `2 (10 layers)`, or `3 (16 layers)`.
- **Root darkening** · **Gravity** · **Randomize** · **Cutout length** — Shapes root AO, gravity droop, directional scatter, and the inner cutout pass fraction.
- **Length mask** · **Fur mask** — Controls strand length and mask placement by texture.
- **Grain · Direction · Advanced** — Foldout containing **Fur strand noise**, **Fur strand scale**, **Fur direction (XYZ)**, **Direction map**, **Direction map scale**, **Direction from vertex color**, **Root offset**, **Shell face culling** (`Off (Two-Sided)` / `Front` / `Back`), and **Alpha to coverage**.
- **Switch actions:** Use **Switch to 3D Card Coat** at the bottom to bake a chosen look into a Card Coat, or **Revert to plain MingToon** to switch back to plain MingToon while keeping stored fur properties.

## lilToon Fur conversion & platform support {#liltoon-변환과-플랫폼}

- **lilToon Fur default conversion:** Converting `lilToon` Fur materials (`Fur`, `FurTwoPass`, `FurCutout`) in **MingToon Manager** defaults to the visual-parity **Shell Fur** path. You can switch to a 3D Card Coat anytime with **Switch to 3D Card Coat**.
- **VRChat upload (`.vrca`):** Supports Single-Pass Instanced Stereo eye indexing and depth macros, and **Auto Optimize** preserves Fur shell shaders and passes during upload.

## More

- [Fur property reference](/reference/fur) — Full property table for Card Coat and Shell Fur
- [MingToon Manager](/workflow/character-manager) — Batch conversion and status checks
