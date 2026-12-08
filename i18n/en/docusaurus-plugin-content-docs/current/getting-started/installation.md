---
id: installation
title: Installation
sidebar_position: 1
---

# Installation

> When you finish this page, you have a Unity project with MingToon installed and no errors.
> It takes about 15 minutes.

## Before you start

- Unity Hub, a Unity version from the table below, and a backup of the project you will work on
- VRChat SDK3 (Avatars) if you target VRChat

## 1. Match the Unity version

| Target | Unity |
|---|---|
| VRChat PC | 2022.3.22f1 |
| Warudo | 2021.3.45f2 |
| General Unity | 2021.3 LTS |

Use 2022.3.22f1 if you target VRChat.
The MingToon VRChat build hook only compiles on 2022.3 or later.
A 2021.3 project has no upload optimization at all.
One project cannot cover both VRChat and Warudo, so split them.

![Unity Hub project list showing editor version 2022.3.22f1](/img/placeholder.png)
<!-- CAPTURE: getting-started/installation-01-unity-version.png | Unity Hub 프로젝트 목록에서 대상 프로젝트의 Editor Version 칸이 2022.3.22f1인 상태 | 1200x700 -->

## 2. Install with the Atelier Manager

MingToon is installed and updated only through the Atelier Manager for Unity.

1. Sign in to [Atelier](https://atelier.io.kr/) and get the product you need. Non-commercial use is [MingToon (free, non-commercial)](https://atelier.io.kr/atelier/asset/raming/37); commercial use is the [MingToon Early Access licence](https://atelier.io.kr/atelier/asset/raming/34). Which one you need is explained in the [licence guide](/legal/beta-license#which-license).
2. Download the Unity manager file from the [Atelier Manager install page](https://atelier.io.kr/atelier-manager), drag it into the Unity window and press `Import` in the dialog.
3. When the import finishes, the Atelier Manager window opens. If it does not, open `Window > Atelier Manager`. Press `Login` and sign in with your Atelier account.
4. The products you got appear in the manager list. Pick MingToon and install it.

Instead of dragging the file, you can use `Package Manager > + > Add package from git URL` (`Install package from git URL` in Unity 6) with `https://github.com/StudioRaming/Onairdeck-Unity-Manager.git`. Git must be installed on the PC.

![The Project window right after Unity imported the MingToon package and finished compiling](/img/placeholder.png)
<!-- CAPTURE: getting-started/installation-02-import-done.png | Project 창에 MingToon 패키지가 들어오고 진행 바가 사라진 직후 상태 | 1200x700 -->

Updates also go through the Atelier Manager. When a new manager version is out, a notice appears at the top of the manager; press `Update`. New MingToon versions are also updated from the manager list.
In a project updated through the Atelier Manager, the `StudioRaming > MingToon > Update` menu is not shown. The manager handles the update check and installation.

Back up the Unity project before updating. During Early Access, the UI, features and look can change, so after an update we recommend converting a copy again from the original material you kept.
Do not delete the existing copy right away; compare it with the new result. To apply the change to an uploaded avatar, upload it again.

## 3. Wait for the first compile to finish {#first-compile}

When you first add or upgrade MingToon, Unity recompiles the scripts.
MingToon then prepares shader combinations needed for the first view in the current environment.
This does not compile every lighting, shadow, instancing, or upload variant.

1. Both new installations and updates show a **MingToon warm-up** progress bar in front. The editor keeps responding, and cached work is skipped. `Cancel` closes only the bar, and the remaining preparation continues in Background Tasks at the bottom right.
2. Open a material after it finishes. Combinations outside the prepared set may still compile on their first draw.

![The MingToon warm-up progress bar in the middle of the Unity screen](/img/placeholder.png)
<!-- CAPTURE: getting-started/installation-02b-warmup-bar.png | 패키지 임포트 또는 업데이트 직후 MingToon 워밍업 진행 바(첫 화면 준비 X / Y 컴파일 완료)가 뜬 상태 | 1200x700 -->

This work starts in one of two cases.

- When the project has no MingToon compile record. That is the first time you add it, and when you have deleted the `Library` folder
- When you install the MingToon package or change its version with the Atelier Manager and Unity finishes registering the package

The compile record is kept in the project's `Library/StudioRaming/MingToon.warmup` file.
Valid records and Unity's actual pass cache let MingToon skip compile requests for combinations already prepared.
The record must match conditions such as shader source, Unity version, and graphics API. Changed source or an unprepared pass causes the required combinations to be prepared again.
This cache belongs to the current project. It does not remove the first compile on another PC or in a new project.

**Cancel** on the progress bar closes only the bar. The compile moves to a Unity Progress item and keeps going, and you see its progress and cancel in the status bar at the bottom right of the editor. If you cancel there, what was finished until then stays recorded.
The remaining variants are compiled by Unity the first time that shader is drawn, so the editor can stall for a moment.

:::note[No compile time is promised]
Compile time varies a lot with the PC and the number of Unity shader compilers, so this page gives no time.
Cache verification in a development build and new-install/update acceptance of a public package are separate steps.
We do not promise zero compilation or a fixed percentage reduction in first-install time.
:::

## 4. Check that the shader arrived

Select one material and open the shader list at the top of the Inspector.
You are fine if `StudioRaming/MingToon/MingToon BRP` is there.
The URP shader is not in the BRP core. It is in the URP add-on, which is offered first as a pre-release to commercial licence holders.

![The Inspector shader dropdown showing the MingToon BRP entry](/img/placeholder.png)
<!-- CAPTURE: getting-started/installation-03-shader-list.png | 재질 Inspector의 Shader 드롭다운을 펼쳐 StudioRaming/MingToon/MingToon BRP가 보이는 상태 | 1200x700 -->

## 5. Check the VRChat integration

This applies only to VRChat targets. After the reload finishes, the Console must contain the line below.

```text
[MingToon] VRChat build hook compiled and registered.
```

![The Console window showing one MingToon build hook registration log line](/img/placeholder.png)
<!-- CAPTURE: getting-started/installation-04-hook-log.png | Console 창에서 [MingToon] VRChat build hook compiled and registered. 한 줄이 보이는 상태 | 1200x700 -->

:::danger[If this line is missing]
The VRChat build hook is not present.
Uploading will not run the automatic optimization.
:::

## 6. Validate the project

Run `StudioRaming > MingToon > Validate Project` from the menu.
If the build target cannot meet shader model 4.5, you get a `MING-ENV-BUILD-TARGET` error.
Continuing in that state makes materials render magenta (pink).
If the editor is 2021.3 and the VRC SDK is present, you get a `MING-VRC-UNITY-VERSION` warning.

![The result window after running Validate Project](/img/placeholder.png)
<!-- CAPTURE: getting-started/installation-05-validate.png | Validate Project를 실행해 결과 목록이 표시된 창 | 1200x700 -->

## Check that it worked

- The Console has no red errors.
- The shader list contains `StudioRaming/MingToon/MingToon BRP`.
- The build hook log is present if you target VRChat.
- `Validate Project` reports no errors.

If any of the four does not match, go to [Troubleshooting](/troubleshooting#install).

## If you upgraded from an earlier version {#이전-버전에서-올라왔다면}

If “Unable to remove the file to be replaced” appears when starting an update from 0.1.11, follow the [older-version update error guidance](/troubleshooting#update-011-file-replace) to check the state and retry. Do not keep repeating the installation if the same error persists.

Right after the update, the [first compile](#first-compile) progress bar can appear again.
On an avatar that already has Manager, the [Setup Wizard](/workflow/setup-wizard) does not open by itself after an update.
The bake cache is rebuilt once.
There is nothing to delete by hand, but the next build or upload takes that much longer.
A VRChat avatar must be uploaded again for this version to apply.
The shader ships with the avatar. The conditions are in [VRChat](/platforms/vrchat).

## Optional: Post Processing Stack v2 {#선택-사항-post-processing-stack-v2}

MingToon works fully without PPv2. This is for scene checks and capture.

1. Install PPv2 **3.4.0**.
2. Add `UNITY_POST_PROCESSING_STACK_V2` manually to **Player Settings > Scripting Define Symbols**.
3. Wait until Unity finishes recompiling.
4. Run `StudioRaming > MingToon > Create or Repair BRP PPv2 Global Volume`.

If you skip step 2, the menu in step 4 does not appear under `StudioRaming > MingToon`.

## What to read next

[Getting Started with Manager](/getting-started/first-material) · [Supported Environments](/platforms/compatibility) · [Troubleshooting](/troubleshooting#install)
