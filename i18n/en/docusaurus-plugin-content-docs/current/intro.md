---
id: intro
title: About MingToon
sidebar_label: About
slug: /
---

# MingToon

> This page explains what MingToon is.
> To start right away, go to [Installation](/getting-started/installation).

## In one line

MingToon is a character toon shader for VRChat and Warudo avatars.
It handles face shadows, surface color and texture, and silhouettes in one inspector.
Build materials one at a time, then align the whole avatar with MingToon Manager.

## If this is your first time, follow this order

1. [Installation](/getting-started/installation) — match the Unity version and install with the Atelier Manager.
2. [Getting Started with Manager](/getting-started/first-material) — convert one avatar.
3. [Basic Settings](/guides/basics) — set color and brightness.
4. [Light and Shadow](/guides/light-and-shadow) — refine the shadow boundary.

## What changes

![A side-by-side render of the same avatar face before and after conversion](/img/intro/intro-01-before-after.png)

### Shadows are split into three kinds

The shadow made by surface curvature is **Form Shadow**.
The shadow cast by a real-time light is **Cast Shadow**.
The shadow drawn from the depth the camera measures is **Depth Shadow**.
For details, see [Light and Shadow](/guides/light-and-shadow) and [Depth Effects](/guides/depth-effects).

### Color and texture stack in layers

Textures, normal maps, and MatCaps (a single sphere image that fakes a highlight) are layered on top of each other.
Masks (black-and-white images where white marks the area the effect applies to) split the coverage.
For details, see [Detail Maps](/guides/detail-maps), [Shadow Pattern (Screentone)](/guides/shadow-pattern), and [Outline](/guides/outline).

### It gets lighter automatically on upload

While editing, you use a heavy shader that can turn every feature on.
When you run a VRC SDK upload or a WARUDO mod build, only the features you use remain.
For details, see [Automatic Optimization On Build](/workflow/build-optimization).

## Inspector tabs and documents

All settings are organized into **8 tabs** in order of how often you touch them. See [Using the Inspector](/guides/inspector) to begin in Simple.

| Inspector tab | What's inside | Document |
|---|---|---|
| **Basic** | Base surface · Extra textures · Alpha · Surface rendering · Lighting · Master controls | [Basic Settings](/guides/basics) · [Reference](/reference/basics) |
| **Shadow** | Form shadow · Cast shadow · Shadow color · Screentone pattern | [Light and Shadow](/guides/light-and-shadow) · [Reference](/reference/light-and-shadow) |
| **Material** | Normal maps · MatCap (with brightness threshold & softness) · PBR · Toon Specular · Area masks · Fur | [Material & Detail Maps](/guides/detail-maps) · [Fur](/guides/fur) · [Reference](/reference/detail-maps) |
| **Rim** | Rim light · Edge rim · Backlight · Front light · In-shadow reflection | [Rim](/guides/rim) · [Reference](/reference/rim) |
| **Effects** | **Detail Maps (0.1.18)** · Emission · Glitter | [Detail Maps](/guides/detail-maps#디테일-맵-0118) · [Reference](/reference/detail-maps) |
| **Character** | Face shading · Face SDF · **Hair highlight** · **Bangs stencil see-through** · Normal outline · Height gradient | [Character Rendering](/guides/character) · [Outline](/guides/outline) |
| **Screen** | Depth rim light · Depth shadow · SSAO (radius & bias at the top) · Inner outline | [Depth Effects](/guides/depth-effects) · [Reference](/reference/depth-effects) |
| **Advanced** | All effects · Render disable · Stencil · Render states | [Using the Inspector](/guides/inspector) · [Reference](/reference/basics) |

:::info[MingToon is an Early Access product in development]
Until the full release, features, screens and rendering results can change, and items can be added or removed. Changes are announced in the patch notes.
It ships in Unity Atelier Manager as three packages: **Core (free, BRP)** · **Core (commercial, BRP)** · **URP Addon**. Non-commercial use is free. Monetized streams, videos or sales need a commercial licence.
Read [Current Limitations and Release](/limitations) and the [licence guide](/legal/beta-license) first.
:::

## Where to get help

[Atelier store page](https://atelier.io.kr/atelier/asset/raming/34) · [Official Discord server](https://discord.gg/Zsj6pkWKKs)

Send bugs to the bug report channel on Discord.
Including the five items below makes reproduction faster.

1. Unity version and target platform (VRChat PC / Warudo / general Unity)
2. Render pipeline (BRP / URP 12.x)
3. MingToon version (the version shown in the Manager header)
4. The full Console log
5. Steps to reproduce
