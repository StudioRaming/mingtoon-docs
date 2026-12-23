---
id: texture-modules
title: Shared Texture Slot UI
sidebar_position: 11
---

# Shared Texture Slot UI

> This page is a reference. There is no set reading order.
> Every texture slot in MingToon uses the same layout. Learn it once here.

Textures and masks have separate cards. Their headers show the preview, assigned texture, and color or strength controls.
**View** only changes preview channels; it does not change material values.
Each card's **Details** row is indented and connected to that card. Opening mask details expands only that mask's settings.

Supported color adjustment, effects, placement, UV and channel controls appear inside Details.
Mask channel, inversion, remap and boundary controls are separate from texture color adjustments.
Simple shows representative slots in compact rows; Full provides the cards and their details.

![One expanded texture slot with its four blocks numbered in the inspector](/img/guides/texture-modules-01-slot-anatomy.png)

## The map row

| Inspector label | Type | What it does |
|---|---|---|
| **Color** | Color | The color multiplied into this map |
| **Empty** | — | Shows the map is empty |
| **Clear Texture** | — | Clears this slot's map |
| **UV · Tiling · Offset** | — | Expands the UV transform for this map only |

:::caution[The map's tiling and the mask's tiling are separate]
The two do not change together automatically.
You can repeat a surface map 30 times while placing the mask only once.
:::

## Color Adjust and Effects

### Channel Source {#채널-소스}

| Inspector label | Type | Values | What it does |
|---|---|---|---|
| **Extract Channel** | Enum | R / G / B / A | Reads only one when you packed several kinds of information into one image |
| **Invert** | Toggle | — | Flips the color that was read |
| **Tint After HSVG** | Toggle | — | Sets whether the color is multiplied before or after color correction |
| **Use Grayscale** | Toggle | — | Skips saturation adjustment on this matcap |

### HSVG {#hsvg}

| Inspector label | Type | Default | What it does |
|---|---|---:|---|
| **Hue** | Float | 0 | Rotates the color around the color wheel |
| **Saturation** | Float | 1 | 0 is grayscale; above 1 is oversaturated |
| **Value** | Float | 1 | Overall brightness |
| **Gamma** | Float | 1 | Adjusts the brightness of the midtones |

With all four at their defaults, the original color comes through unchanged.

If the result looks wrong, set them back to 0, 1, 1, 1 and compare with the original.

## UV & Motion {#uv-router}

| Inspector label | Type | Values or default | What it does |
|---|---|---|---|
| **UV Channel** | Enum | UV0 (default) / UV1 / UV2 / UV3 | Which UV set of the mesh to read |
| **Scroll Speed (X/Y)** | Float | 0, 0 | How many tiles it flows per second |
| **Base Rotation (°)** | Float | 0 | Rotates around the UV center |
| **Rotation Speed (°/s)** | Float | 0 | Degrees of rotation per second |

Only choose `UV1` to `UV3` when the author told you extra UVs were included.

Expand **Sprite Sheet / Atlas** to play back a grid texture.

Set **Columns / Rows**, **Frame / Play Count** and **Playback Speed (FPS)**.

If **Frame / Play Count** is 0, the atlas is not used.

Expand **Decal & Mirroring** to place a logo at one spot.

You have to turn on **Use as Decal** first before the other fields come alive.

**Flip the Copied Side** only works once **Copy to Other Side** is on.

## Mask Details {#마스크-세부-설정}

| Inspector label | Type | Values or default | What it does |
|---|---|---|---|
| **Mask Map** | Texture | Empty | Leave it empty and it applies to the whole material |
| **Mask Channel** | Enum | R / G / B / A / Full RGBA (Luminance) | The channel to read from the mask |
| **Invert** | Toggle | Off | Reverses the area it applies to |
| **Feather / Softness** | Float | 0 | Blurs the mask boundary |

### How to use remapping {#리맵을-쓰는-법}

Values below **Remap Start** become 0. Raise it and the applied area narrows.

Values above **Remap End** become 1. Lower it and the boundary gets abrupt.

Set the two to the same value and the boundary becomes completely hard.

- Turn on **Gradient Mode** to use a directional gradient without a texture.
While it is off, **Angle**, **Start**, **End** and **Center (UV)** are ignored.

:::tip[Detail Map shared mask & live MatCap preview (0.1.18)]
- **Detail Maps** in the `Effects` tab share **1 mask per slot** across albedo, normal, and roughness/smoothness to cut down on texture waste.
- In **MatCap** layers and Detail Map MatCap masks, adjusting **Brightness Threshold** and **Softness** updates the left preview in the inspector live.
:::

## Layer slots {#레이어-수}

| Module | Shader maximum |
|---|---:|
| Additional Texture | 10 |
| Normal Maps | 5 |
| MatCap | 5 |

The layer count list only shows 0 to 2 at first.

To use more, press the **Use More Layers (up to N)** button.

N differs per module. Surface stack is 10, normal is 5, matcap is 5.

This display limit does not reduce the shader's actual maximum.

Each layer card has **+ Add layer**, enable, move up/down and delete in one place.
Turning a layer off keeps the slot and skips its work; turning it back on restores the stored values.

**Original texture import settings** at the top of the texture view groups the selected materials'
**Max size**, **PC format** and **Quality** by texture type.
Only the original slots of the selected materials are included, and import happens only when you press **Apply**.
Choices such as **Keep**, **None**, **Normal**, **High** and **Low** appear in the Inspector language, and the saved values are the same.
In a narrow Inspector the import row splits into two lines so the **Apply** button is not pushed out.
The import settings in the texture gallery scroll instead of being cut off.

:::caution[Layer order changes the result]
Compositing stacks in order from the bottom up.
After reordering, check each slot's strength again.
:::

## Mask packs {#마스크-팩}

You set a mask in the source slot of each card. The editing shader and the generated shader read the same fixed 9 RGB packs.
There are 7 surface packs (10 additional texture slots, color adjustment, 5 matcap slots, 5 normal slots), 1 depth pack (Depth Effects, rim, shadow) and 1 rim pack (Fresnel rim, rim shade, shadow reflected light), 27 slots in all. The alpha channel is not used.

- The source channel choice is applied when the pack is made, and per-slot adjustments stay on the material.
- An empty slot reads as unmasked, and a pack with no input is not made.
- Editing previews use a temporary result. On save, Play, build and Bake they are synchronized to `Assets/StudioRaming/MingToonGenerated/MaskPacks`.
- Closing the Inspector, or changing a mask outside it (Manager, multi-material editing, Undo, re-importing a mask PNG), brings the source material's pack up to date, so the mask does not revert to an old one.
- If a pack cannot be prepared, the WARUDO build and the VRChat upload stop.
- If `MaskPacks` holds a file with the same name that MingToon did not create, the build stops and tells you to move that file.

Do not delete the old `MaskArrays` by hand. Sharing packs does not mean every sample count or all GPU time goes down.

## Copy / paste values {#값-복사--붙여넣기}

Right-click a property or a layer header to get the copy menu.

You can copy one value, one layer, or one tab at a time.

Paste applies only compatible fields and is recorded as a single Undo.

Mismatched fields are skipped, like pasting a matcap value onto a normal layer.

The counts applied and skipped appear in the Console log.

**Copy** and **Paste** in the `⋯` menu of a section header also move the UV mode, scroll and rotation, and atlas animation settings.

## Check this when nothing shows

1. See whether the map slot is empty.
2. See whether that module's layer count and strength are not 0.
3. See whether the map and mask tiling match the UV you intended.
4. See whether a parent switch such as **Use as Decal** is on.
5. Set HSVG back to its defaults and compare.

## Related pages

- [Basic Settings guide](/guides/basics) — base map and surface mode
- [Detail Maps](/guides/detail-maps) — layers, PBR and matcap
- [Editing Multiple Materials](/guides/bulk-editing) — the same value across many
