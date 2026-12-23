---
id: inspector
title: Using the Inspector
sidebar_position: 1
---

# Using the Inspector

Select a MingToon material to open its inspector. Set the look in Simple, then refine features in Full.

## Try it in 30 seconds

1. Select one converted material.
2. Switch to **Full**.
3. Type `Blur` into **Search features** and select **1st Shadow Blur** from the suggestions.
4. Check that Form Shadow is enabled, then lower the value to 0.05.

Typing and selecting a suggestion are separate actions. Selecting a suggestion switches to Full, opens its group and module, and clears the favorites and changed-value filters.

## The three view modes {#보기-모드}

| Mode | Purpose |
|---|---|
| **Simple** | Set the look using key controls for look, basic settings, color, shadow, emission, material, rim, face and screen effects |
| **Full** | Adjust every module and advanced render state |
| **Bulk** | Write shared values to several materials found by scope and filters |

Simple and Full edit the same material values. Switching modes preserves them.
Search accepts Korean, English and Japanese labels and supported lilToon names.

## The navigation bar and 8 tabs {#이동-막대와-그룹}

The header contains view mode, collapse/expand controls, **Search features**, filters (favorites and changed values), load estimate, and the **tab navigation bar**.
Full places these **8 tabs** in order to match your workflow:

![0.1.18 MingToon 8-tab inspector header and Basic tab layout](/img/guides/inspector-01-tabs-overview.png)

| Order | Tab | Key features | Related guide |
|---|---|---|---|
| 1 | **Basic** | Base Surface → Additional Texture → Alpha → Surface Rendering → Lighting → Master Adjust | [Basic Settings](/guides/basics) |
| 2 | **Shadow** | Form Shadow · Cast Shadow · Shadow Color · Screentone Pattern | [Light and Shadow](/guides/light-and-shadow) |
| 3 | **Material** | Normal Maps · MatCap (incl. Brightness Threshold & Softness) · PBR · Toon Specular · Region Mask · Fur | [Material & Detail Maps](/guides/detail-maps) · [Fur](/guides/fur) |
| 4 | **Rim** | Rim Light · Edge Rim · Backlight · Front Light · Shadow Reflection | [Rim](/guides/rim) |
| 5 | **Effects** | **Detail Maps (0.1.18)** · Emission · Glitter | [Detail Maps](/guides/detail-maps#디테일-맵-0118) |
| 6 | **Character** | Face Shading · Face SDF · **Hair Highlight** · **Bang Stencil Overlay** · Normal Outline · Height Gradient | [Character Rendering](/guides/character) · [Outline](/guides/outline) |
| 7 | **Screen** | Depth Rim Light · Depth Shadow · SSAO (Radius & Bias exposed at top) · Inner Outline | [Depth Effects](/guides/depth-effects) |
| 8 | **Advanced** | All Effects · Render Disabled · Stencil · Render State | [Basic Settings Reference](/reference/basics) |

## Enable and expand are separate {#모듈-행}

A module checkbox enables or disables its effect; its arrow and name expand or collapse its settings.
A collapsed row shows summary chips, a dot for values differing from defaults, and a `⋯` menu.
Disabling preserves saved settings. Collapsing alone does not disable an effect.
Basic modules without a checkbox contain shared material settings.

Turning Depth Effects off dims the Depth Rim Light, Depth Shadow, SSAO, and Inner Outline rows below it.
Check the parent switch and [depth availability](/guides/depth-effects#깊이-가용성).

## All Effects and Render Disabled {#전체-효과--가장-위의-마스터-스위치}

**All Effects** and **Render Disabled** are in the **Advanced** tab.
All Effects off skips effect processing while keeping the base surface, alpha and silhouette handling.
Render Disabled separately prevents this material from being displayed.
The top warning reports either state when it prevents the intended look.

## Quick Settings {#빠른-설정}

The first card in Full collects common look, color, shadow and outline values.
It edits the same values as the original modules, so both update together.
A material opened for the first time starts with Quick Settings open and the other groups collapsed.

The load display estimates cost from material settings. It is not GPU utilization or a measured FPS value.

## Search, filters and presets across all tabs

Use **Favorites Only** and **Changed Values Only** to narrow the visible items.
Changed values are compared with factory defaults, including changes made by presets.
Use the row's `⋯` menu for favorites and resets.
Starting in 0.1.18, **every tab—including Detail Maps and Hair Highlight—provides a preset dropdown and save button**. Start fast with factory presets, then save combinations you like as your own presets to reuse on other avatars.
Changing the display language does not change material values.

## Material menu and section menu {#재질-메뉴와-섹션-메뉴}

The `⋯` at the right of the header bar is the material menu.
It holds **Open Manual**, **Copy Material Values**, **Paste**, **Paste Only**, **Expand All**, **Collapse All**, **Select MingToon Materials in Scene** and **Save & Manage Presets**.

The `⋯` at the right of a section header in Full is the menu for that feature.

| Item | What it does |
|---|---|
| **Reset to Preset Values** | Resets only this section to the preset values |
| **Reset to Shader Defaults** | Resets only this section to the shader defaults |
| **Copy** · **Paste** | Moves this section's values to the same section of another material. UV mode, scroll and rotation, and atlas animation settings go with them |
| **Apply Section Preset** · **Save as Section Preset** | Saves and applies only this section as a preset |
| **Add to Favorites** · **Open Manual** | Marks it as a favorite, and opens the manual for this feature |

## Looks and colors {#룩과-색감}

Pick the look and the colors on the **Look** card at the top of Full.

- **Look**: Pick a saved look from one list. It goes into the selected materials only after you press **Apply**. Each material gets the values for its material type (clothes and props, face, skin).
- **Colors**: A color preset applies to the selected materials as soon as you pick it, and Undo takes it back. **Edit** opens the color preset editor, where you can change the chosen colors or add new ones.

Ending a preview in the color preset editor does not erase values you changed in the Inspector in the meantime, such as a replaced texture.
If the color preset file you applied was deleted or moved, resetting the color values goes back to the shader defaults.
To make a look preset yourself, see [Editing Multiple Materials](/guides/bulk-editing#룩-프리셋-만들기).

## Several materials at once

Unity shows mixed values when selected materials differ.
Editing a mixed value writes the same value to every selected material.
Choose targets in the Manager's material-selection row, then open the material inspector.
See [Editing Multiple Materials](/guides/bulk-editing) for scope-based editing.

The material menu supports copying and pasting all data, values, textures, keywords or render queue.
Pasting applies to the selected targets and can be undone.

:::caution[Face proxies only within the same character]
Select only one avatar's Face materials when editing a face proxy in the Scene view.
Editing cannot start if materials from different avatars are mixed.
:::

## Common problems

If a value does not change the look, check All Effects, Render Disabled, the module checkbox and its prerequisites.
If a row is missing, check search and both filters, then switch to Full.
Normal Map Shadow is inside normal-map settings; see [Detail Maps](/guides/detail-maps#노멀맵-그림자).

[Basic Settings](/guides/basics) · [MingToon Manager](/workflow/character-manager) · [Troubleshooting](/troubleshooting#performance)
