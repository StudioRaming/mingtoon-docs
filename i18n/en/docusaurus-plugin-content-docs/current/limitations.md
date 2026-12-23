---
id: limitations
title: Current Limitations and Release
sidebar_position: 91
---

# What MingToon does not do right now

> This page is an explanation. To install now, see [Installation](/getting-started/installation).

## In one line

MingToon is an Early Access product in development. On Atelier it ships as three packages: **MingToon Core (commercial)**, **MingToon Core (free, non-commercial)**, and **MingToon URP Add-on (commercial)**.

Check the current version in the Atelier Manager list. Changes by version are in the [changelog](/changelog).

This documentation describes version **0.1.18**. See the [0.1.18 patch notes](/changelog/0.1.18) for the latest changes. It does not guarantee identical looks across every VRChat world or a specific frame rate on particular hardware.

## What to know before you ship

| Item | Current state |
|---|---|
| **Early Access** | Until the full release, features, screens and rendering results can change, and items can be added or removed. Changes are announced in the patch notes. [Licence guide](/legal/beta-license#early-access) |
| **Separate products** | Face SDF Maker and Mask Maker are sold separately and are not included in this release. Ming Light Controller is included free with a commercial licence |
| **Performance figures** | Results vary by PC specs and world, so we do not promise absolute GPU timings. Manager's `Current load` is an estimate, not actual GPU time |
| **VRChat PC** | The main target. Automatic upload optimization and build hooks work; in-game appearance can vary with world lighting |
| **VRChat Quest** | It does not run the MingToon shader directly |
| **WARUDO** | Passes WARUDO Mod SDK 0.15.2 security checks and supports `Build for WARUDO`, Mod Mate, and SDK builds |
| **URP** | **MingToon URP Add-on** supports Unity 2021.3 + URP 12.x. URP 13 and later, and URP in VRChat, are not supported |
| **Depth effects** | Visible only when the host provides camera depth |
| **lilToon conversion** | An interoperability tool. It does not clone another shader's result |
| **VRC Light Volumes 3** | A native v3 path is included. Identical shadow appearance in every v3 and v2 world has not been confirmed |
| **First conversion display** | A cyan placeholder can remain while asynchronous shader compilation is active. Check again after compilation settles |
| **Outline smoothing** | Separately from material and slot conversion, the optional smoothing stage fails and rolls back that stage's mesh changes if any target lacks tangents. Original mesh data is preserved |

→ [Supported Environments](/platforms/compatibility) · [How far depth effects are guaranteed](/platforms/vrchat#깊이-효과가-어디까지-보장되나)

## Installation and updates

MingToon is installed and updated only through the Atelier Manager for Unity. The steps are in [Installation](/getting-started/installation).

## What to check yourself before shipping

Check the following before handing your work to anyone else.

1. The Console has 0 C# and shader errors.
2. You captured the full body and the face of a real avatar separately.
3. The target platform build succeeds.
4. You looked at it on the target platform. For VRChat, check your own view, a mirror, and the Photo Camera separately.

`StudioRaming > MingToon > Validate Project` screens the environment conditions first.

:::note[This part is yours]
We run shader compile regression tests and EditMode tests on every release.
What you check is the result as it appears on a real avatar.
:::

## Licence

Non-commercial use is free. Monetized streams, videos or sales need a commercial licence. The allowed scope is written in one place only.

→ [Licence guide](/legal/beta-license)

## Bug reports

See the bottom of [Troubleshooting](/troubleshooting) for what information to include and how to collect it. You can send it directly to the bug report channel on the [official Discord server](https://discord.gg/Zsj6pkWKKs).
