---
id: warudo-build-guide
title: Build a WARUDO character
sidebar_position: 2.5
description: Steps to turn a MingToon character into a .warudo file you can use in WARUDO. Requirements, three build methods, loading, checking, and troubleshooting.
---

# Build a WARUDO character

> By the end of this page, you will have a `.warudo` file that contains your MingToon character, and you can load it in WARUDO and check it.
> If this is your first time, start with [Method 1](#route-mingtoon).

## Three ways to build {#routes}

| | Method 1. MingToon `Build for WARUDO` | Method 2. WARUDO Mod Mate | Method 3. WARUDO SDK only |
|---|---|---|---|
| One-line summary | A dedicated build window included in MingToon | A free modding helper from StudioRaming | The basic tools WARUDO provides |
| What it handles for you | Sets the mod name, icon, output folder, and version. Adds the MingToon scripts it needs. Restores the settings after the build. Checks for unsaved scenes before saving. | Manages names, folders, and build history. Builds several in a row. | Nothing. You do the steps below yourself. |
| What you do yourself | Prepares the requirements. Sets the build target to Windows 64-bit. | Prepares the requirements. Sets up the character (Setup Character). | Prepares the requirements. Sets up the character (Setup Character). Sets the mod name and icon. |
| Who it's for | First-time creators and MingToon characters | People who already use Mod Mate | People who want to use WARUDO's official method as it is |

For a MingToon character, **we recommend Method 1.**

All three methods include the MingToon runtime scripts and depth-effect hooks during the build, so depth effects work in both Basic WARUDO and WARUDO Pro.

---

## 1. Requirements {#requirements}

### 1-1. Choose based on the WARUDO you use

| WARUDO you use | Unity render pipeline | MingToon package |
|---|---|---|
| **WARUDO Pro** | **URP** (Universal Render Pipeline 12.x) | MingToon base package + **MingToon URP add-on** |
| **Basic WARUDO** | **BRP** (Built-in Render Pipeline) | MingToon base package |

- We use **2021.3.45f2** for Unity and **0.15.2** for the WARUDO Mod SDK.
- The URP add-on must be the **same version** as the base package. If they differ, the Unity Console shows a one-line notice.
- Starting from 0.1.18, the `StudioRaming.MingToon.URP.Warudo` assembly connects directly without `System.Reflection`, passing WARUDO Mod SDK 0.15.2's UMod code security checks with no errors.
- The URP add-on is available under a commercial license (Streaming/Creator). For which license you need, see the [License guide](/legal/beta-license#which-license).
- You cannot use the same project for VRChat. Create a separate project only for WARUDO. → [Installation](/getting-started/installation)

### 1-2. Installation steps

Install and update MingToon **only through Atelier Manager.**

1. Create a new WARUDO project with Unity 2021.3.45f2 in Unity Hub.2. Install the WARUDO Mod SDK by following the [WARUDO official SDK installation guide](https://docs.warudo.app/docs/modding/sdk-installation).
3. Install the MingToon base package with [Atelier Manager](https://atelier.io.kr/atelier-manager). Wait for compilation to finish, then check that the Console has no errors.
4. If you use WARUDO Pro (URP), also install the **MingToon URP add-on** in the same Atelier Manager, at the same version.
5. WARUDO must be installed through Steam. The default output folder for Method 1 is the WARUDO folder in Steam.

![Atelier Manager window showing MingToon in the installed list](/img/warudo-build/01-atelier-manager.png)

### 1-3. Settings to check once before building {#requirements-settings}

1. **Mod Tool security setting:** Usually there is nothing to do. The WARUDO Mod SDK comes with scripts in mods allowed (`Allow Scripts In Mods` is on). This setting is not shown in the `Warudo > Mod Settings` window. If a build stops with the message "The WARUDO Mod Tool blocks scripts in mods", install the Mod SDK again as in the install guide and build again.
2. **Build target:** In `File > Build Settings`, select `PC, Mac & Linux Standalone`, set Target Platform to `Windows` and Architecture to `Intel 64-bit`, then press `Switch Platform`. (If the target is different, Method 1 shows a notice and stops before it writes anything. You can also change it with `Switch now` in the notice.)


---

## 2. Method 1. MingToon `Build for WARUDO` {#route-mingtoon}

### 2-1. Open the build window

Place the character in the scene and open the window in one of these two ways. It appears only on objects that have MingToon in them.

- **Right-click the character in the Hierarchy > `MingToon > Build for WARUDO (Character)`**
- Or, in the `MingToon Manager` Inspector of the character, expand the `Build for WARUDO` section under the `Start` item and press `Build as Character...`.

![Hierarchy right-click menu showing MingToon > Build for WARUDO (Character)](/img/warudo-build/02-menu.png)
![MingToon Manager Start item, Build for WARUDO section](/img/warudo-build/03-manager-section.png)

If the menu does not appear, see [Troubleshooting](#troubleshooting).

### 2-2. What to set in the build window

![Build for WARUDO window, one character card](/img/warudo-build/04-build-window.png)

1. Check that the card's `Type` is `Character`. If it is a prop, change it to `Character`.
2. Check the `Mod name`. By default, it is the object name.
3. For the icon, make the character visible in the Scene view and press `Recapture icon` to shoot it again from that angle. If you don't press it, the icon is shot automatically from the front.
4. At the bottom of the window, set the `Output folder` (change it with `Choose...`; `Default` resets it to the WARUDO install folder), `Version`, and `Author`. If you leave them empty, the values from the WARUDO Mod Tool settings are used.
5. If a mod with the same name already exists, either turn on the option that adds a number to the name if one already exists (_2, _3), or leave it off and press `Replace` to overwrite the mod.
6. Press `Build`. If there is an unsaved scene or asset, the `Save and build` window opens first.

### 2-3. What the tool does for you

- The MingToon scripts the character needs (such as `MingToonWarudoCloseFitHost`) are added to the mod automatically.
- In URP, bangs and face stencil see-through automatically splits submeshes into 4 at build time so hidden expression parts and back hair never show through. You do not need to tune render queues by hand.
- The scene and materials do not change. When the build finishes, the Mod Tool settings also return to their original values.
- Characters whose outfits have their own skeleton (armature) are also loaded as humanoids in the build copy, matched to the body bones with the same names. (From 0.1.16-hotfix.10.)
- If Atelier Manager creates a protection file (`.srlock`), it moves the file right next to the mod file.

### 2-4. How to check that it finished

- If the build finishes without errors, a `<Mod name>.warudo` file is created in the `Output folder`. The default output folder is the `Characters` folder in Steam WARUDO.
- Check that the Console has no `[MingToon]` errors. How to read the log is in [Building a WARUDO mod](/platforms/warudo#warudo-mod-build).

---

## 3. Method 2. WARUDO Mod Mate {#route-mod-mate}

WARUDO Mod Mate is a free helper distributed by StudioRaming. Where to get it and how to install it are in the [WARUDO Mod Mate guide](https://github.com/StudioRaming/WARUDO-Mod-Mate).

1. Import the Mod Mate package. (`Assets > Import Package > Custom Package...`)
2. First, prepare the character for WARUDO with Step 1 of Method 3 (Setup Character) below. Mod Mate does not create the character rigging for you.
3. Right-click the character in the Hierarchy and choose `WARUDO Mod Mate > Character`.
4. The `Warudo Build · Character` window opens. Check `Mod name`. The default is the object name. To decorate the name, turn on `Prefix the scene name`, `Append today's date` or `Add a number if the name exists (_2, _3…)`.
5. The line at the bottom shows the output folder, version and author. The default output folder is the `Characters` folder of the installed WARUDO. To keep the file somewhere else, click `Settings` and change it in the build settings of the Mod Mate window.
6. If a note says the thumbnail was not captured, make sure the character is visible in the Scene view and click `Recapture thumbnails`. When you are ready, click `Build`. To back out, click `Cancel`.

(The display language of the Mod Mate window can be changed in the list at its top right. The names above are the English display.)

![Warudo Build · Character window of Mod Mate](/img/warudo-build/09-mod-mate-quick-build.png)

![Hierarchy right-click menu showing WARUDO Mod Mate > Character](/img/warudo-build/05-wmm-menu.png)

**What you do yourself:** Character setup (Setup Character), and checking that the MingToon scripts were added (see [Verify](#verify) below).

## 4. Method 3. WARUDO SDK only {#route-sdk}

### 4-1. Character setup

1. Open `Warudo > Setup Character...`.
2. Select the character object in the Hierarchy. Until you do, the window shows `Please select the character GameObject in scene.` and the button is disabled.
3. Check that `Active mod` at the top is the mod you mean to build. `Has animator` and `Normalized bones` below it show `True` or `False`.
4. Click `Setup selected GameObject as character mod`.

(This window is shown in English only.)

![Warudo > Setup Character window](/img/warudo-build/06-setup-character.png)

### 4-2. Create and build a mod

1. To create a new mod, use `Warudo > New Mod`. If the mod already exists, select it with `Warudo > Switch Active Mod...`.
2. Check that the character prefab is in the active mod folder.
3. Run `Warudo > Build Mod` (shortcut `Ctrl+Shift+B`).

![Warudo menu: New Mod, Switch Active Mod, Setup Character, Mod Settings, Build Mod](/img/warudo-build/07-warudo-menu.png)

**What you do yourself:** Set the name, icon, output location, and version. When the build finishes, copy the `.warudo` file you created into the `Characters` folder of WARUDO yourself.

When you run `Warudo > Build Mod`, MingToon compiles the character’s runtime assemblies (`MingToonManager`, `MingToonWarudoCloseFitHost`, etc.) in the background and attaches them via a UMod hook, so depth effects also work on mods built this way. If you start a build right after opening the editor before the ~30-second background compile finishes, it pauses with a notice—wait a moment and click Build Mod again.

---

## 5. Where the built file is and how to load it in WARUDO {#load}

1. Check that `<Mod name>.warudo` is in the `Characters` folder of Steam WARUDO. (Default output for Methods 1 and 2.)
2. If a `<Mod name>.srlock` file is next to it, **keep them together.** When you move or copy the file, move both.
3. Start WARUDO, press `Add asset`, and add a `Character`. On the added character, open the list where you choose the character source and select the mod you just made. For detailed steps, follow the [WARUDO official guide](https://docs.warudo.app/).


## 6. Check that it worked {#verify}

### 6-1. The first time you load it

- The character should look like MingToon (shading steps, outline), not magenta (pink) or transparent.
- The character should not stand in a T-pose. It should move as a WARUDO humanoid.

![MingToon character loaded in WARUDO](/img/warudo-build/08-in-warudo.png)

### 6-2. Lighting settings in WARUDO Environment

Lighting settings in WARUDO's Environment affect the brightness and shadows of the MingToon character.

- **Lights Affect Character:** When the scene’s brightest directional light has **Lights Affect Character** set to **No**, it excludes the character layer and MingToon promotes the strongest directional light that does reach the character into the main-light slot.
  - If the character has **WARUDO Close Fit Host** (added automatically during URP conversion, or via `StudioRaming > MingToon > URP > Add WARUDO Close Fit Host to Selection`), MingToon draws a dedicated close-fit shadow map along that promoted directional light.
  - Without the host, URP draws no shadow map for that secondary directional light, so that light casts no shadow on the character.
  - When no directional light reaches the character at all, no close-fit shadow map is drawn and MingToon uses its fallback light direction.

### 6-3. What to check when an effect does not show

1. If you updated MingToon after building, build the character again.
2. If you already loaded a MingToon character built with an older version in the same WARUDO session, restart WARUDO once.
3. Check that your pipeline and packages match, using the table in [Requirements](#requirements).

4. **WARUDO Pro (URP) Depth Rim Light & Depth Shadow conditions:** The material must have **Depth Effects** and **Depth Rim Light** / **Depth Shadow** enabled, and either the character must have **WARUDO Close Fit Host** (`MingToonWarudoCloseFitHost`, attached automatically on URP conversion or added via `StudioRaming > MingToon > URP > Add WARUDO Close Fit Host to Selection`) so `MingToonUrpDepthEffectsRendererFeature` requests the camera depth texture at runtime, or WARUDO must already be rendering camera depth.
5. **Basic WARUDO (BRP) depth conditions:** `MingToonWarudoDepthBridge.cs` must be installed in `Warudo_Data/StreamingAssets/Playground` inside the WARUDO installation folder.

---

## 7. Troubleshooting {#troubleshooting}

| Symptom | What to check |
|---|---|
| The `Build for WARUDO` menu does not appear | Check that you selected a scene object with MingToon in it, and that the project includes the WARUDO Mod Tool. The menu does not appear in Play mode. |
| The build stops with "The active build target is ..." | In `File > Build Settings`, run `Switch Platform` with Windows 64-bit, then build again. You can also use `Switch now` in the notice window. |
| The message says the `Managed` folder for WARUDO is missing | If you moved WARUDO to another Steam library, check that the actual installation with the `Managed` folder is detected. If an empty folder is left in the default Steam folder, a warning appears in the Console. |
| The character looks magenta (pink), or it says a shader is missing | Check that the package matches your pipeline. A URP project must have the URP add-on in the same version as the base package. → [Troubleshooting: Magenta](/troubleshooting) |
| The build finished, but the depth effect or shadow effect is missing | After a MingToon update, build the character again and restart WARUDO once. For the conditions of each effect, see [Depth effects](/guides/depth-effects). |
| A notice about the protection file (`.srlock`) appears | If the Console shows `[Atelier] Protected file written: …` followed by `Upload only this .srlock as the product file, never the plain .warudo.`, protection is on for that mod in Atelier Manager. That sentence tells you which file to upload when you sell. For use on your own PC, keep the `.srlock` file next to the `.warudo` file and move them together. |
| MingToon does not update | Do not change the files while the Unity Editor is open. Update only with `Update` in Atelier Manager. During the update, the manager reopens the project once. |


## Next

[WARUDO platform guide](/platforms/warudo) · [Depth-based effects](/guides/depth-effects) · [Troubleshooting](/troubleshooting#warudo)
