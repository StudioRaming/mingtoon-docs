---
id: limitations
title: Current Limitations and Release
sidebar_position: 91
---

# What MingToon does not do right now

> This page is an explanation. To install now, see [Installation](/getting-started/installation).

## In one line

MingToon is a public open beta. Only the Built-in pipeline (BRP) is distributed.

Check the current version in `StudioRaming > MingToon > Update`. Changes by version are in the [changelog](/changelog).

The stable 0.1.12 document is a pre-release draft; the 0.1.12-preview.2 document describes the published preview and its current validation status. Preview and stable releases use separate feeds. Stable 0.1.11 remains current. Stable publication follows new-install, existing-project update, compile, and Manager-screen acceptance. Editing these documents does not complete installation acceptance. → [Stable draft](/changelog/0.1.12#v0112) · [Published preview.2 notes](/changelog/0.1.12-preview.2#v0112-preview2)

## What to know before you ship

| Item | Current state |
|---|---|
| **Preview (0.1.12-preview.2)** | A public development candidate in the preview feed, not a stable release. An existing 0.1.11 project update, conversion, MLC and private upload were checked; this does not mean every new-install/update UI or first-paint path passed |
| **Separate products** | Ming Light Controller (MLC), Face SDF Studio and Mask Maker are separate products and are not included in this release |
| **Performance figures** | There are no validated GPU ms or SetPass improvement figures. We make no performance claims. Manager's `Current load` is an estimate, not GPU time. This preview has no feature that measures GPU time |
| **VRChat PC** | The main target. Verification is manual and release certification is not finished |
| **VRChat Quest** | It does not run the MingToon shader directly |
| **WARUDO** | BRP development installation and preset application were checked. Mod-build and runtime rendering checks for the current release are separate |
| **URP** | Not included in this BRP open beta |
| **Depth effects** | Visible only when the host provides camera depth |
| **lilToon conversion** | An interoperability tool. It does not clone another shader's result |
| **VRC Light Volumes 3** | The stable 0.1.11 is compatible with the legacy v2 buffer only. The 0.1.12 preview contains a native v3 path, but it has not been confirmed that every v3 world's shadow scene looks the same as v2 |
| **Light Volume cast shadows** | Still look different from 0.1.10 in v2 and v3 worlds |
| **First conversion display** | A cyan placeholder can remain while asynchronous shader compilation is active. Check again after compilation settles |
| **Outline smoothing** | Separately from material and slot conversion, the optional smoothing stage fails and rolls back that stage's mesh changes if any target lacks tangents. Original mesh data is preserved |

→ [Supported Environments](/platforms/compatibility) · [How far depth effects are guaranteed](/platforms/vrchat#깊이-효과가-어디까지-보장되나)

## There are two installation routes

The BRP core installed through VCC is a source package. The BOOTH installer is a DLL distribution route.

Both routes point at the same BRP core version. A preview version does not change the stable version on these two routes; it is distributed only through a separate preview feed.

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

## License

The current open beta does not allow commercial use. The allowed scope and future structure are written in one place only.

→ [License and Commercial Use](/legal/beta-license)

## Beta feedback

Please report bugs in the bug report channel of the [official Discord server](https://discord.gg/Zsj6pkWKKs).

Including the following makes reproduction faster.

1. Unity version and target platform (VRChat PC / WARUDO / general Unity)
2. Render pipeline (BRP / URP 12.x)
3. MingToon version (for a preview, the full form such as `0.1.12-preview.2`)
4. The full Console log
5. Steps to reproduce

To search by symptom first, go to [Troubleshooting](/troubleshooting).
