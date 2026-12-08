---
id: limitations
title: Current Limitations and Release
sidebar_position: 91
---

# What MingToon does not do right now

> This page is an explanation. To install now, see [Installation](/getting-started/installation).

## In one line

MingToon is an Early Access product in development. What ships now is the Built-in pipeline (BRP) core, plus the URP add-on offered first to commercial licence holders (pre-release).

Check the current version in the Atelier Manager list. Changes by version are in the [changelog](/changelog).

This documentation describes version 0.1.16-hotfix.10. See the [0.1.16-hotfix.10 notes](/changelog/0.1.16-hotfix.10#v0116hotfix10) for the cumulative changes. This does not certify identical looks across every VRChat world or validated GPU performance figures.

## What to know before you ship

| Item | Current state |
|---|---|
| **Early Access** | Until the full release, features, screens and rendering results can change, and items can be added or removed. Changes are announced in the patch notes. [Licence guide](/legal/beta-license#early-access) |
| **Separate products** | Face SDF Maker and Mask Maker are sold separately and are not included in this release. Ming Light Controller is included free with a commercial licence |
| **Performance figures** | There are no validated GPU ms or SetPass improvement figures. We make no performance claims. Manager's `Current load` is an estimate, not GPU time. This version has no feature that measures GPU time |
| **VRChat PC** | The main target. Verification is manual and release certification is not finished |
| **VRChat Quest** | It does not run the MingToon shader directly |
| **WARUDO** | `Build for WARUDO` makes character and prop mods. Runtime rendering checks for the current release are separate |
| **URP** | The URP add-on is offered first as a pre-release to commercial licence holders. The supported range is Unity 2021.3 + URP 12.x. URP 13 and later, and URP in VRChat, are not supported |
| **Depth effects** | Visible only when the host provides camera depth |
| **lilToon conversion** | An interoperability tool. It does not clone another shader's result |
| **VRC Light Volumes 3** | A native v3 path is included. Identical shadow appearance in every v3 and v2 world has not been confirmed |
| **Light Volume cast shadows** | They can look different from earlier versions in v2 and v3 worlds |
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

Please report bugs in the bug report channel of the [official Discord server](https://discord.gg/Zsj6pkWKKs).

Including the following makes reproduction faster.

1. Unity version and target platform (VRChat PC / WARUDO / general Unity)
2. Render pipeline (BRP / URP 12.x)
3. MingToon version (use the full version shown in Manager)
4. The full Console log
5. Steps to reproduce

To search by symptom first, go to [Troubleshooting](/troubleshooting).
