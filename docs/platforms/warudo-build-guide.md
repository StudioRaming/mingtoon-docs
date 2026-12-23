---
id: warudo-build-guide
title: WARUDO 캐릭터 만들기
sidebar_position: 2.5
description: MingToon 캐릭터를 WARUDO에서 쓸 수 있는 .warudo 파일로 만드는 순서. 준비물, 세 가지 빌드 방법, 불러오기, 확인, 문제 해결.
---

# WARUDO 캐릭터 만들기

> 이 페이지를 끝내면 MingToon 캐릭터가 들어 있는 `.warudo` 파일이 생기고, WARUDO에서 불러와 확인할 수 있습니다.
> 처음이라면 [방법 1](#route-mingtoon)부터 따라 하세요.

## 만드는 방법 세 가지 {#routes}

| | 방법 1. MingToon `WARUDO로 빌드` | 방법 2. WARUDO Mod Mate | 방법 3. WARUDO SDK만 쓰기 |
|---|---|---|---|
| 한 줄 설명 | MingToon에 들어 있는 전용 빌드 창 | StudioRaming의 무료 모딩 도우미 | WARUDO가 주는 기본 도구 |
| 알아서 해 주는 것 | 모드 이름·아이콘·출력 폴더·버전 정하기, 필요한 MingToon 스크립트 담기, 빌드 뒤 설정 되돌리기, 저장하지 않은 씬 저장 확인 | 이름·폴더·빌드 이력 관리, 여러 개 연속 빌드 | 없음. 아래 단계를 직접 합니다 |
| 직접 해야 하는 것 | 준비물 맞추기, 빌드 타깃 Windows 64-bit | 준비물 맞추기, 캐릭터 설정(Setup Character) | 준비물 맞추기, 캐릭터 설정, 모드 이름·아이콘 |
| 이런 분께 | 처음 만드는 분, MingToon 캐릭터 | 이미 Mod Mate를 쓰는 분 | WARUDO 공식 방식 그대로 쓰고 싶은 분 |

MingToon 캐릭터라면 **방법 1을 권합니다.**

세 방법 모두 빌드 시 MingToon 런타임 스크립트와 깊이 효과 설정을 포함하므로 기본 WARUDO·WARUDO Pro에서 깊이 효과를 사용할 수 있습니다.

---

## 1. 준비물 {#requirements}

### 1-1. 쓰는 WARUDO에 따라 정합니다

| 쓰는 WARUDO | Unity 렌더 파이프라인 | MingToon 패키지 |
|---|---|---|
| **WARUDO Pro** | **URP** (Universal Render Pipeline 12.x) | MingToon 기본 패키지 + **MingToon URP 애드온** |
| **기본 WARUDO** | **BRP** (Built-in Render Pipeline) | MingToon 기본 패키지 |

- Unity는 **2021.3.45f2**, WARUDO Mod SDK는 **0.15.2**를 기준으로 합니다.
- URP 애드온은 기본 패키지와 **같은 버전**이어야 합니다. 다르면 Unity Console에 한 줄 안내가 나옵니다.
- 0.1.18부터 `StudioRaming.MingToon.URP.Warudo` 어셈블리가 `System.Reflection` 없이 직접 연결되므로 WARUDO Mod SDK 0.15.2의 UMod 코드 보안 검증을 오류 없이 통과합니다.
- URP 애드온은 상업 라이선스(Streaming/Creator)로 받을 수 있습니다. 어느 라이선스가 필요한지는 [라이선스 안내](/legal/beta-license#which-license)를 보세요.
- VRChat 프로젝트와 한 프로젝트로 겸할 수 없습니다. WARUDO 전용 프로젝트를 따로 만드세요. → [설치](/getting-started/installation)

### 1-2. 설치 순서

MingToon은 **Atelier Manager로만** 설치하고 업데이트합니다.

1. Unity Hub에서 Unity 2021.3.45f2로 WARUDO용 프로젝트를 새로 만듭니다.
2. [WARUDO 공식 SDK 설치 안내](https://docs.warudo.app/docs/modding/sdk-installation)에 따라 WARUDO Mod SDK를 넣습니다.
3. [Atelier Manager](https://atelier.io.kr/atelier-manager)로 MingToon 기본 패키지를 설치합니다. 컴파일이 끝나고 Console에 오류가 없는지 확인합니다.
4. WARUDO Pro용(URP)이라면 같은 Atelier Manager에서 **MingToon URP 애드온**도 같은 버전으로 설치합니다.
5. WARUDO가 Steam에 설치되어 있어야 합니다. 방법 1의 기본 출력 폴더가 Steam의 WARUDO 폴더입니다.

![Atelier Manager 창에서 MingToon이 설치된 목록](/img/warudo-build/01-atelier-manager.png)

### 1-3. 빌드 전에 한 번 맞춰 둘 것 {#requirements-settings}

1. **Mod Tool 보안 설정:** 보통 할 일이 없습니다. WARUDO Mod SDK는 모드 안의 스크립트를 허용하는 상태(`Allow Scripts In Mods` 켜짐)로 들어옵니다. 이 설정은 `Warudo > Mod Settings` 창에 나오지 않습니다. 빌드가 "WARUDO Mod Tool 설정에서 모드 안의 스크립트가 막혀 있어요"라는 안내를 띄우며 멈추면, Mod SDK를 설치 안내대로 다시 넣은 뒤 빌드하세요.
2. **빌드 타깃:** `File > Build Settings`에서 `PC, Mac & Linux Standalone`을 고르고 Target Platform은 `Windows`, Architecture는 `Intel 64-bit`로 한 뒤 `Switch Platform`을 누릅니다. (방법 1은 다른 타깃이면 안내를 띄우고 아무것도 쓰기 전에 멈춥니다. 안내의 `지금 전환`으로 바꿀 수도 있습니다.)


---

## 2. 방법 1. MingToon `WARUDO로 빌드` {#route-mingtoon}

### 2-1. 빌드 창 열기

캐릭터를 씬에 놓고 아래 둘 중 하나로 엽니다. MingToon이 들어간 오브젝트에서만 나타납니다.

- **Hierarchy에서 캐릭터를 우클릭 > `MingToon > Build for WARUDO (Character)`**
- 또는 캐릭터의 `MingToon Manager` 인스펙터에서 `시작` 항목의 `WARUDO로 빌드`를 펼치고 `캐릭터로 빌드...`를 누릅니다.

![Hierarchy 우클릭 메뉴의 MingToon > Build for WARUDO (Character)](/img/warudo-build/02-menu.png)
![MingToon Manager의 시작 항목, WARUDO로 빌드 섹션](/img/warudo-build/03-manager-section.png)

메뉴가 보이지 않으면 [문제 해결](#troubleshooting)을 보세요.

### 2-2. 빌드 창에서 정할 것

![WARUDO로 빌드 창, 캐릭터 카드 한 장](/img/warudo-build/04-build-window.png)

1. 카드의 `종류`가 `캐릭터`인지 확인합니다. 소품이면 `캐릭터`로 바꿉니다.
2. `모드 이름`을 확인합니다. 기본은 오브젝트 이름입니다.
3. 아이콘은 Scene 뷰에서 캐릭터를 보이게 한 뒤 `아이콘 다시 찍기`를 누르면 그 구도로 다시 찍습니다. 안 눌러도 정면 구도로 자동으로 찍힙니다.
4. 창 아래쪽에서 `출력 폴더`(`선택...`으로 바꿈, `기본값`은 WARUDO 설치 폴더로 되돌림), `버전`, `제작자`를 정합니다. 비워 두면 WARUDO Mod Tool 설정의 값을 씁니다.
5. 같은 이름의 모드가 이미 있으면 `같은 이름이 있으면 번호 붙이기 (_2, _3)`를 켜서 이름 뒤에 번호를 붙이거나, 끈 채로 `덮어쓰기`를 눌러 덮어씁니다.
6. `빌드`를 누릅니다. 저장하지 않은 씬이나 에셋이 있으면 `저장하고 빌드` 창이 먼저 뜹니다.

### 2-3. 직접 안 해도 되는 것

- 캐릭터에 필요한 MingToon 스크립트(`MingToonWarudoCloseFitHost` 등)가 모드에 자동으로 들어갑니다.
- URP에서는 앞머리·얼굴 스텐실 투과가 표정 파츠나 뒷머리 안쪽까지 뚫고 나오지 않도록 빌드 시 서브메시를 자동으로 4분할해 처리합니다. 사용자가 렌더 큐를 손으로 맞출 필요가 없습니다.
- 씬과 머티리얼은 바뀌지 않습니다. 빌드가 끝나면 Mod Tool의 설정도 원래대로 돌아갑니다.
- 의상이 자기 뼈대(아마튜어)를 가진 캐릭터도 빌드용 복사본에서 같은 이름의 몸 뼈에 맞춰 휴머노이드로 불러와집니다. (0.1.16-hotfix.10부터)
- Atelier Manager의 보호 파일(`.srlock`)이 만들어지면 모드 파일 바로 옆으로 옮겨 줍니다.

### 2-4. 끝났는지 보는 법

- 오류 없이 끝나면 `출력 폴더`에 `<모드 이름>.warudo` 파일이 생깁니다. 기본 출력 폴더는 Steam WARUDO의 `Characters` 폴더입니다.
- Console에 `[MingToon]` 오류가 없는지 확인합니다. 로그 읽는 법은 [WARUDO 모드 빌드](/platforms/warudo#warudo-mod-build)에 있습니다.

---

## 3. 방법 2. WARUDO Mod Mate {#route-mod-mate}

WARUDO Mod Mate는 StudioRaming이 배포하는 무료 도우미입니다. 받는 곳과 설치법은 [WARUDO Mod Mate 안내](https://github.com/StudioRaming/WARUDO-Mod-Mate)에 있습니다.

1. Mod Mate 패키지를 임포트합니다. (`Assets > Import Package > Custom Package...`)
2. 먼저 아래 [방법 3의 1단계(Setup Character)](#route-sdk)로 캐릭터를 WARUDO용으로 준비합니다. Mod Mate는 캐릭터 리깅을 만들어 주지 않습니다.
3. Hierarchy에서 캐릭터를 우클릭하고 `WARUDO Mod Mate > Character`를 고릅니다.
4. `Warudo 빌드 · 캐릭터 (Character)` 창이 열립니다. `모드 이름 (Mod name)`을 확인합니다. 기본은 오브젝트 이름입니다. 이름을 꾸미고 싶다면 `이름 앞에 씬 이름 붙이기`, `이름 뒤에 오늘 날짜 붙이기`, `같은 이름이 있으면 번호 붙이기 (_2, _3…)` 중에서 켭니다.
5. 창 아래쪽 줄에 출력 폴더, 버전, 제작자가 보입니다. 기본 출력 폴더가 설치된 WARUDO의 `Characters` 폴더이므로, 따로 두려면 `설정 열기`를 눌러 Mod Mate 창의 빌드 설정에서 바꿉니다.
6. 썸네일이 안 찍혔다는 안내가 보이면 Scene 뷰에서 캐릭터가 보이는지 확인하고 `썸네일 다시 찍기`를 누릅니다. 준비가 끝나면 `빌드`를 누릅니다. 그만두려면 `취소`를 누릅니다.

(Mod Mate 창의 표시 언어는 창 오른쪽 위 목록에서 바꿀 수 있습니다. 위 이름은 한국어 표시 기준입니다.)

![Mod Mate의 Warudo 빌드 · 캐릭터 창](/img/warudo-build/09-mod-mate-quick-build.png)

![Hierarchy 우클릭 메뉴의 WARUDO Mod Mate > Character](/img/warudo-build/05-wmm-menu.png)

**직접 해야 하는 것:** 캐릭터 설정(Setup Character), MingToon 스크립트가 들어갔는지 확인(아래 [확인](#verify)). 

## 4. 방법 3. WARUDO SDK만 쓰기 {#route-sdk}

### 4-1. 캐릭터 설정

1. `Warudo > Setup Character...`를 엽니다.
2. Hierarchy에서 캐릭터 오브젝트를 고릅니다. 고르기 전에는 창에 `Please select the character GameObject in scene.`이 보이고 버튼이 눌리지 않습니다.
3. 창 위쪽의 `Active mod`가 지금 만들려는 모드 이름인지 확인합니다. 아래에 `Has animator`와 `Normalized bones`가 `True` 또는 `False`로 보입니다.
4. `Setup selected GameObject as character mod` 버튼을 누릅니다.

(이 창은 영어로만 표시됩니다.)

![Warudo > Setup Character 창](/img/warudo-build/06-setup-character.png)

### 4-2. 모드 만들기와 빌드

1. 모드를 새로 만들려면 `Warudo > New Mod`로 만들고, 이미 있으면 `Warudo > Switch Active Mod...`로 고릅니다.
2. 캐릭터 프리팹이 활성 모드 폴더에 있는지 확인합니다.
3. `Warudo > Build Mod`(단축키 `Ctrl+Shift+B`)를 실행합니다.

![Warudo 메뉴: New Mod, Switch Active Mod, Setup Character, Mod Settings, Build Mod](/img/warudo-build/07-warudo-menu.png)

**직접 해야 하는 것:** 이름, 아이콘, 출력 위치, 버전을 직접 정합니다. 빌드가 끝나면 만들어진 `.warudo` 파일을 WARUDO의 `Characters` 폴더에 직접 복사합니다.

MingToon은 `Warudo > Build Mod` 실행 시 캐릭터에 필요한 MingToon 런타임 어셈블리(`MingToonManager`, `MingToonWarudoCloseFitHost` 등)를 백그라운드 컴파일 후 UMod 훅으로 함께 실어 주므로, 이 방법으로 만든 모드에서도 깊이 효과가 동작합니다. 에디터를 연 직후 백그라운드 컴파일(약 30초)이 끝나기 전에 빌드를 누르면 준비 중 안내와 함께 멈추니 잠시 뒤 다시 눌러 주세요.

---

## 5. 만든 파일 위치와 WARUDO에서 불러오기 {#load}

1. 만들어진 `<모드 이름>.warudo`가 Steam WARUDO의 `Characters` 폴더에 있는지 봅니다. (방법 1과 2의 기본 출력)
2. 옆에 `<모드 이름>.srlock` 파일이 있으면 **같이 두세요.** 파일을 옮기거나 복사할 때 둘을 함께 옮깁니다.
3. WARUDO를 실행하고 `에셋 추가`를 눌러 `캐릭터`를 추가합니다. 추가한 캐릭터에서 캐릭터 소스를 고르는 목록을 열어 방금 만든 모드를 고릅니다. 한국어 화면 기준 이름이며, 자세한 조작은 [WARUDO 공식 안내](https://docs.warudo.app/)를 따릅니다.


## 6. 잘 됐는지 확인 {#verify}

### 6-1. 처음 불러왔을 때

- 캐릭터가 마젠타(분홍)나 투명이 아니라 MingToon 룩(음영 단계, 아웃라인)으로 보여야 합니다.
- 캐릭터가 T포즈로 서 있지 않고 WARUDO의 휴머노이드로 움직여야 합니다.

![WARUDO에서 불러온 MingToon 캐릭터](/img/warudo-build/08-in-warudo.png)

### 6-2. WARUDO Environment의 조명 설정

WARUDO의 Environment(환경)에 있는 조명 관련 설정이 MingToon 캐릭터의 밝기와 그림자에 영향을 줍니다.

- **캐릭터에 영향을 주는 라이트 (Lights Affect Character):** 씬에서 가장 밝은 디렉셔널 라이트를 **아니오(No)** 로 꺼 두면 그 광원이 캐릭터 레이어를 비추지 않고, 대신 캐릭터를 비추는 다른 디렉셔널 라이트가 주광으로 승격됩니다.
  - 캐릭터에 **WARUDO Close Fit Host**(`StudioRaming > MingToon > URP > Add WARUDO Close Fit Host to Selection`, URP 변환 시 자동 추가)가 있으면 승격된 디렉셔널 라이트 방향으로 전용 근접 그림자가 정상 생성됩니다.
  - 호스트가 없으면 URP가 해당 보조 디렉셔널 라이트의 그림자 맵을 그리지 않으므로 그 광원의 그림자가 캐릭터에 생기지 않습니다.
  - 모든 디렉셔널 라이트가 캐릭터를 비추지 않으면 근접 그림자 맵을 그리지 않고 기본 대체 광원 방향을 씁니다.

### 6-3. 효과가 안 보일 때 확인할 것

1. 빌드한 뒤에 MingToon을 업데이트했다면 캐릭터를 다시 빌드합니다.
2. 이전 버전으로 만든 MingToon 캐릭터를 같은 WARUDO 실행에서 이미 불러왔다면 WARUDO를 한 번 다시 시작합니다.
3. 쓰는 파이프라인과 패키지가 맞는지 [준비물](#requirements) 표로 확인합니다.

4. **WARUDO Pro (URP) 깊이 림라이트·깊이 그림자 조건:** 머티리얼의 **깊이 효과**와 **깊이 림라이트** 또는 **깊이 그림자**가 켜져 있어야 하며, 캐릭터에 **WARUDO Close Fit Host**(`MingToonWarudoCloseFitHost`, URP 변환 시 자동 부착 또는 `StudioRaming > MingToon > URP > Add WARUDO Close Fit Host to Selection`으로 추가)가 있어 런타임에 `MingToonUrpDepthEffectsRendererFeature`가 카메라 깊이를 요청하거나 WARUDO가 이미 카메라 깊이를 생성하고 있어야 합니다.
5. **기본 WARUDO (BRP) 깊이 효과 조건:** WARUDO 설치 폴더의 `Warudo_Data/StreamingAssets/Playground`에 `MingToonWarudoDepthBridge.cs`가 설치되어 있어야 합니다.

---

## 7. 문제 해결 {#troubleshooting}

| 증상 | 확인할 것 |
|---|---|
| `WARUDO로 빌드` 메뉴가 안 보여요 | MingToon이 들어간 씬 오브젝트를 골랐는지, 프로젝트에 WARUDO Mod Tool이 들어 있는지 확인하세요. Play 모드에서는 나타나지 않습니다. |
| 빌드가 "활성 빌드 타깃이 ..."라며 멈춰요 | `File > Build Settings`에서 Windows 64-bit로 `Switch Platform`을 한 뒤 다시 빌드하세요. 안내 창의 `지금 전환`으로도 됩니다. |
| `WARUDO Managed 폴더가 없어요` | WARUDO를 다른 Steam 라이브러리로 옮겼다면 `Managed` 폴더가 있는 실제 설치가 잡히는지 확인하세요. 기본 Steam 폴더에 빈 폴더가 남아 있으면 Console에 경고가 뜹니다. |
| 마젠타(분홍)로 보이거나 셰이더가 없다고 나와요 | 파이프라인에 맞는 패키지인지 보세요. URP 프로젝트에는 URP 애드온이 기본 패키지와 같은 버전으로 들어 있어야 합니다. → [문제 해결: 마젠타](/troubleshooting) |
| 빌드는 됐는데 깊이 효과·그림자 효과가 없어요 | MingToon 업데이트 뒤에는 캐릭터를 다시 빌드하고, WARUDO를 한 번 다시 시작하세요. 효과별 조건은 [깊이 효과](/guides/depth-effects)를 보세요. |
| 보호 파일(`.srlock`) 관련 안내가 나와요 | Console에 `[Atelier] 보호 파일을 만들었습니다: …` 다음 줄로 `판매 파일로는 이 .srlock 만 올리세요. 원본 .warudo 는 올리지 마세요.`가 뜨면 Atelier Manager의 보호가 켜진 모드입니다. 이 문장은 판매할 때 올릴 파일을 알려 주는 안내입니다. 내 PC에서 쓸 때는 `.warudo` 파일 옆의 `.srlock` 파일을 함께 두고, 옮길 때 같이 옮깁니다. |
| MingToon 업데이트가 안 돼요 | Unity 에디터를 열어 둔 채 파일을 바꾸지 말고, Atelier Manager의 `Update`로만 올립니다. 업데이트 중 매니저가 프로젝트를 한 번 다시 엽니다. |


## 다음

[Warudo 플랫폼 안내](/platforms/warudo) · [깊이 기반 효과](/guides/depth-effects) · [문제 해결](/troubleshooting#warudo)
