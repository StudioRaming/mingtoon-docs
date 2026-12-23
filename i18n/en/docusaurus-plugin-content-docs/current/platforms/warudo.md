---
id: warudo
title: Warudo
sidebar_position: 3
---

# Warudo

> This page is for people using a MingToon character in WARUDO.
> It covers installing the depth supply plugin and checking the mod build.
> If this is your first build, start with [Building a WARUDO character](/platforms/warudo-build-guide).

## Reference versions

| Item | Value |
|---|---|
| Unity | **2021.3.45f2** |
| WARUDO Mod SDK | **0.15.2** |
| Render pipeline | Basic WARUDO: Built-in (BRP) · WARUDO Pro: URP 12.x (URP add-on required) |

:::danger[It cannot share a project with VRChat]
VRChat uses Unity 2022.3.22f1 and WARUDO uses 2021.3.45f2. Split the projects by target.
:::

:::note[BRP and URP supply depth differently]
- **Basic WARUDO (BRP)**: Install the **WARUDO Depth Bridge** below into the WARUDO application's `Playground` folder.
- **WARUDO Pro (URP)**: Depth Bridge is not needed. **WARUDO Close Fit Host** (`MingToonWarudoCloseFitHost`, attached automatically to the character) and `MingToonUrpDepthEffectsRendererFeature` request camera depth. Starting from 0.1.18, they connect directly without `System.Reflection` so they pass Mod SDK 0.15.2 security checks.
:::

---

## Installing camera depth — WARUDO Depth Bridge (BRP only) {#warudo-depth-bridge}

Depth rim light, depth shadow, the inner outline and SSAO need the WARUDO camera's depth texture.

On Basic WARUDO (BRP), a standalone plugin source included in the package supplies that depth. On WARUDO Pro (URP), skip this step and verify that **WARUDO Close Fit Host** is attached.

### This installs into WARUDO itself, not into the character

:::caution[It is not a component you attach to a prefab]
This file is a global plugin that runs in the WARUDO application's Playground.
Do not put it in the character mod folder or add it to a prefab as a component.
:::

### Installation

1. In the Unity project, find `Assets/StudioRaming/MingToon/Docs/Warudo/MingToonWarudoDepthBridge.cs.txt`.
2. Copy this file into `Warudo_Data/StreamingAssets/Playground` in the WARUDO install folder.
3. Remove the trailing `.txt` from the file name so it becomes `MingToonWarudoDepthBridge.cs`.
4. Restart WARUDO and confirm the `[MingToon Warudo Depth Bridge] installed` log in the Console.

If `MingToon Warudo Depth Bridge` shows in the plugin list, it worked.

![File Explorer with MingToonWarudoDepthBridge.cs inside Warudo_Data/StreamingAssets/Playground in the WARUDO install folder](/img/platforms/warudo-01-playground-folder.png)

### What it supplies

The plugin checks the active Game camera right before every render.

- It requests a depth texture on each camera.
- It passes the center, left-eye and right-eye view matrices as shader globals.
- It handles not only the main screen but also active Spout, NDI and transition cameras, per camera.
- Even when cameras change, it does not cache one and uses the camera actually rendering.

The plugin does not depend on the MingToon runtime assembly. That is why it ships as a standalone file.

### Checking by symptom

| Symptom | What to check |
|---|---|
| All depth effects are empty | The Playground path, the `.cs` extension, the `installed` log |
| The main screen is fine but Spout and NDI differ | The `depth enabled for camera=` log for that output camera |
| Only the normal outline shows and there are no inner lines | The normal outline does not need depth. Start from whether the Bridge loaded |

→ [Troubleshooting — WARUDO](/troubleshooting#warudo)

---

## Build for WARUDO {#build-for-warudo}

How to build an object containing MingToon straight into a WARUDO character or prop mod (`.warudo`). Step-by-step screenshots and a comparison with Mod Mate and standalone SDK builds are covered in [Build a WARUDO character](/platforms/warudo-build-guide).

- Open the build window from the **Build for WARUDO** section of the `Start` tab in `MingToon Manager`, or by right-clicking in the Hierarchy and choosing `MingToon > Build for WARUDO (Character)` / `(Prop)`.
- Requires the Windows 64-bit build target and a Steam installation of WARUDO. The MingToon runtime scripts used by the object (such as `MingToonWarudoCloseFitHost`) are included in the mod automatically.
- **Bangs & face stencil see-through (URP)**: During build, bangs materials covering the face are automatically split into 4 submeshes so hidden expression parts and back hair never show through. You do not need to tune render queues or stencil values by hand.
- **Mod SDK 0.15.2 security check compatibility (0.1.18)**: `System.Reflection` calls were removed from `StudioRaming.MingToon.URP.Warudo`, so mods pass UMod code security checks without errors.

---

## WARUDO mod build {#warudo-mod-build}

Running `Warudo > Build Mod` makes MingToon's build hook apply automatic optimization.

It uses UMod's processor path, not Unity's general build callbacks.

### Scope

- It finds the build root among the GameObjects UMod exports and optimizes only that character.
- It adds the generated shaders and textures to the UMod build asset list.
- It restores the authoring materials when the build finishes or fails.
- If it cannot determine the export root, it falls back to the MingToon materials in the loaded scenes and leaves a warning.

### Logs to check

| Log | Meaning |
|---|---|
| `[MingToon] Warudo mod build processor entered` | The hook ran |
| `[MingToon] Applied auto optimize and registered N generated assets.` | The optimization was applied |
| `[MingToon] Restored authored materials.` | It returned to the authoring state |
| `[MingToon] Could not restore authored materials.` | Restore failed. Do not use this build |

:::note[A manual Bake is not the standard procedure]
WARUDO export also uses automatic optimization on build. Use a manual Bake only when you need the baked material assets themselves.
:::

→ [Manual Bake and Restore](/workflow/bake-and-restore)

### Depth light

A WARUDO build also carries the depth light when it uses depth effects.

You can force it out with **Remove depth light on build** in the MingToon Manager.
→ [VRChat depth light](/platforms/vrchat#vrchat-깊이-라이트)

---

## Lighting differences

- **VRC Light Volumes (Test)** is for VRChat worlds. Turn it off in WARUDO and use Unity Light Probes.
- Built-in point and spot additional lights come in through the ForwardAdd pass.
- If additional lights are strong, adjust with **Additional Light Receive** and **Additional Light Intensity**.
- If you use several cameras, check depth effects and transparency sorting per output.

:::caution[ForwardAdd does not get the shadow filter]
In WARUDO Built-in, the in-shadow reflection created by additional lights is not filtered.
For the detailed conditions, see the [Rim reference](/reference/rim).
:::

## Export checklist

1. Use Unity 2021.3.45f2 and WARUDO Mod SDK 0.15.2, matching the pipeline: BRP for basic WARUDO, URP (with the URP add-on) for WARUDO Pro.
2. For Basic WARUDO (BRP), `MingToonWarudoDepthBridge.cs` is installed in Playground; for WARUDO Pro (URP), `MingToonWarudoCloseFitHost` is attached to the character.
3. The `Warudo > Build Mod` or `Build for WARUDO` Console has no optimization, restore, or security-check errors.
4. Check depth effects and bangs stencil see-through on the main screen and on the actual output camera.
5. If the scene lighting is hard to control, adjust **Preserve Base Map Color** and **Minimum Final Brightness**.

## Next

[Automatic Optimization On Build](/workflow/build-optimization) · [Depth Effects](/guides/depth-effects) · [Light and Shadow](/guides/light-and-shadow)
