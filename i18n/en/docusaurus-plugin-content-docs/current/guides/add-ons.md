---
id: add-ons
title: Paid Add-ons and Integration
sidebar_position: 14
---

# Paid Add-ons and Integration

> This page is for people who got here by pressing a locked button.
> You can find out in one read what that button is and whether you need it.

## The short answer

MingToon itself installs, compiles and runs with no add-ons at all.

Add-ons only handle **creating** data. The side that **reads** that data is always the MingToon shader.

So textures or vertex colors made with an external tool give the same result.

## Distinguishing tools and add-ons

MingToon itself installs and runs without any extra tools. The **URP Add-on** is a render pipeline support package, and the three tools below are optional **Creator Tools** that make authoring assets easier.

- **Render pipeline add-on**: **MingToon URP Add-on** (for Unity 2021.3 + URP 12.x / WARUDO Pro; install the same version alongside Core)
- **Creator Tools (optional)**: Three editor tools that help create data — they only handle **creating** data, while the MingToon shader is the side that **reads** it.

| Tool | What it creates | What to use instead |
|---|---|---|
| **Mask Maker** | Paints masks and vertex colors directly in the Scene view | Put a mask texture made in an external tool straight into the slot |
| **Face SDF Maker** | Creates face shadow SDF maps | Put an SDF texture you already have into the slot |
| **Ming Light Controller** | Creates VRChat expression menus and parameters | Adjust the values directly in the inspector |

- [Mask Maker Integration](/guides/mask-maker) — the `MM` button and vertex paint
- [Face SDF and Face SDF Maker](/guides/face-sdf) — SDF map format and hookup
- [Using Ming Light Controller](/guides/ming-light-controller) — generating in-game menus

## Why do locked buttons still show

Graying a button out erases the fact that the feature exists at all.

So the button stays, and pressing it sends you to that tool's documentation.

:::note[These are not assembly references]
MingToon does not reference the three tools at compile time. It finds them by name at run time.
With all three absent, MingToon's installation, compilation and behavior are unaffected.
:::

## I installed it and the button is still locked

1. Wait for Unity to finish compiling, then reopen the inspector.
2. Check the Console for compile errors.
3. Check that you selected only one material. Some buttons will not press with several selected.
4. Check that the slot is a target of that tool. If it is not, the button is not attached at all.

## Purchase and release status

Each tool's store page and current release status are written in its own document.

Mask Maker ([store page](https://atelier.io.kr/atelier/asset/raming/28)) and Face SDF Maker ([store page](https://atelier.io.kr/atelier/asset/raming/36)) are sold separately on Atelier. Ming Light Controller ([store page](https://atelier.io.kr/atelier/asset/raming/38)) is included free with the MingToon commercial licence. All of them install through the Atelier Manager.

## Related pages

- [Mask Maker Integration](/guides/mask-maker)
- [Face SDF and Face SDF Maker](/guides/face-sdf)
- [Using Ming Light Controller](/guides/ming-light-controller)
- [MingToon Manager](/workflow/character-manager)
