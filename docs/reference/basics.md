---
id: basics
title: 기본 설정
sidebar_position: 1
---

# 기본 설정

재질을 만들면 가장 먼저 만지는 항목입니다. 베이스 색, 표면 모드, 투명도, 스텐실을 담습니다.

이 페이지는 값을 찾는 표입니다. 켜는 순서가 필요하면 [기본 설정 가이드](/guides/basics)를 보세요.

제목과 차례는 인스펙터의 섹션 이름과 표시 순서를 그대로 따릅니다.

맵과 마스크 슬롯 안의 항목은 모든 슬롯이 같습니다.
채널·리맵·페더·마스크 UV는 [텍스처 슬롯 공통 UI](/guides/texture-modules)에 한 번만 적었습니다.

## 표면 렌더링 {#표면-렌더링}

| 인스펙터 라벨 | 프로퍼티 | 형식 | 범위 | 기본값 | 하는 일 |
|---|---|---|---|---|---|
| **표면 모드** | `_MingSurfaceMode` | 실수 | - | 0 | - |
| **컬링** | `_Cull` | 선택 | Off / Front / Back | Back | - |
| **아웃라인 컬링** | `_OutlineHullCull` | 선택 | Off / Front / Back | Front | - |
| **뒷면 라이팅 노멀 뒤집기** | `_FlipBackfaceNormal` | 켜기/끄기 | - | 켜짐 | - |
| **깊이 기록** | `_ZWrite` | 실수 | - | 1 | 표면을 그릴 때 깊이 버퍼에 깊이를 기록합니다 |
| **카메라 깊이 기록** | `_DepthShadowCastEnabled` | 켜기/끄기 | - | 켜짐 | 이 재질을 카메라 깊이 텍스처에 기록할지 정합니다 |
| **블렌드 프리셋** | `_MingBlendPreset` | 실수 | - | 0 | - |
| **소스 합성** | `_SrcBlend` | 실수 | - | 1 | - |
| **대상 합성** | `_DstBlend` | 실수 | - | 0 | - |
| **합성 연산** | `_BlendOp` | 선택 | Add / Subtract / ReverseSubtract / Min / Max | Add | - |
| **투 패스 모드** | `_TwoSidedDualPass` | 켜기/끄기 | - | 꺼짐 | - |
| **투명 깊이 선기록** | `_TransparentDepthPrepass` | 켜기/끄기 | - | 꺼짐 | - |
| **깊이 비교** | `_ZTest` | 선택 | Disabled / Never / Less / Equal / LessEqual / Greater / NotEqual / GreaterEqual / Always | LessEqual | - |
| **컬러 마스크** | `_ColorMask` | 정수 | 0 ~ 15 | 15 | - |
| **아웃라인 소스 합성** | `_OutlineHullSrcBlend` | 실수 | - | 5 | - |
| **아웃라인 대상 합성** | `_OutlineHullDstBlend` | 실수 | - | 10 | - |

## 기본 표면 {#기본-표면}


### 기본 표면 {#기본-표면-base}

| 인스펙터 라벨 | 프로퍼티 | 형식 | 범위 | 기본값 | 하는 일 |
|---|---|---|---|---|---|
| **베이스 맵** | `_MainTex` | 텍스처 | - | 없음 | 캐릭터의 기본 색 텍스처입니다 |
| **베이스 색상** | `_Color` | 색상 | - | 흰색 | 베이스 맵 위에 덧입히는 색입니다 |
| **베이스맵 전체 불투명도** | `_BaseMapOpacity` | 실수 | 0 ~ 1 | 1 | 베이스 텍스처 알파에 마지막으로 곱하는 값입니다 |
| **틴트 합성 모드** | `_ColorBlendMode` | 선택 | Normal / Multiply / Add / Screen / Color / Overlay | Multiply | 베이스 색상을 베이스 맵과 어떻게 섞을지 정합니다 |

### 색상 보정 {#기본-표면-base_adjust}

| 인스펙터 라벨 | 프로퍼티 | 형식 | 범위 | 기본값 | 하는 일 |
|---|---|---|---|---|---|
| **범위 마스크 사용** | `_BaseAdjustMaskEnabled` | 켜기/끄기 | - | 꺼짐 | 베이스 색조보정(HSVG)을 마스크가 흰색인 곳에만 적용합니다 |
| **기본 색상 보정 마스크** | `_BaseAdjustMask` | 텍스처 | - | 없음 | - |
| **마스크 채널** | `_BaseAdjustMaskChannel` | 선택 | R / G / B / A / Luma | R | 범위 마스크에서 읽을 채널입니다 |
| **마스크 반전** | `_BaseAdjustMaskInvert` | 켜기/끄기 | - | 꺼짐 | 범위 마스크의 흑백을 뒤집어 색조보정이 적용되는 부위를 반대로 만듭니다 |

### 그라데이션 {#기본-표면-gradation}

| 인스펙터 라벨 | 프로퍼티 | 형식 | 범위 | 기본값 | 하는 일 |
|---|---|---|---|---|---|
| **그라데이션 LUT 사용** | `_BaseGradationEnabled` | 켜기/끄기 | - | 꺼짐 | 베이스 맵의 색을 R·G·B 채널별 램프로 다시 매핑합니다 |
| **그라데이션 LUT** | `_BaseGradationTex` | 텍스처 | - | 없음 | 가로 방향 램프 텍스처입니다 |
| **그라데이션 강도** | `_BaseGradationStrength` | 실수 | 0 ~ 1 | 0 | 원본 색과 램프 결과를 섞는 비율입니다 |

## 알파와 컷아웃 {#알파와-컷아웃}

| 인스펙터 라벨 | 프로퍼티 | 형식 | 범위 | 기본값 | 하는 일 |
|---|---|---|---|---|---|
| **알파와 컷아웃 전체 사용** | `_SurfaceAlphaEffectsEnabled` | 켜기/끄기 | - | 켜짐 | 알파 마스크·컷오프·부드러운 컷아웃·거리·프레넬·방향 알파 변환을 한 번에 켜고 끕니다 |

### 알파 마스크 {#알파와-컷아웃-alpha_mask}

| 인스펙터 라벨 | 프로퍼티 | 형식 | 범위 | 기본값 | 하는 일 |
|---|---|---|---|---|---|
| **알파 마스크 사용** | `_AlphaMaskEnabled` | 켜기/끄기 | - | 꺼짐 | 별도 이미지와 베이스 맵 알파를 선택한 합성 방식으로 결합합니다 |
| **마스크 이미지** | `_AlphaMask` | 텍스처 | - | 없음 | 투명도로 사용할 흑백 이미지입니다 |

### 컷아웃 {#알파와-컷아웃-cutout}

| 인스펙터 라벨 | 프로퍼티 | 형식 | 범위 | 기본값 | 하는 일 |
|---|---|---|---|---|---|
| **컷아웃 기준** | `_Cutoff` | 실수 | 0 ~ 1 | 0 | 컷아웃 사용을 켜면 알파가 이 값보다 낮은 픽셀을 잘라냅니다 |

### 페이드 {#알파와-컷아웃-fades}

| 인스펙터 라벨 | 프로퍼티 | 형식 | 범위 | 기본값 | 하는 일 |
|---|---|---|---|---|---|
| **거리 페이드 사용** | `_AlphaDistanceFadeEnabled` | 켜기/끄기 | - | 꺼짐 | 카메라와의 거리에 따라 표면을 사라지게 합니다 |
| **각도 페이드 사용** | `_AlphaFresnelEnabled` | 켜기/끄기 | - | 꺼짐 | 표면이 카메라를 향한 정도에 따라 투명도를 바꿉니다 |
| **방향성 뷰 알파 사용** | `_AlphaDirectionalEnabled` | 켜기/끄기 | - | 꺼짐 | 메시 로컬 축 또는 Face Provider 기준의 카메라 방향에 따라 표면 불투명도를 조절합니다 |

### 알파 옵션 {#알파와-컷아웃-alpha_options}

| 인스펙터 라벨 | 프로퍼티 | 형식 | 범위 | 기본값 | 하는 일 |
|---|---|---|---|---|---|
| **부드러운 컷아웃** | `_AlphaToCoverage` | 켜기/끄기 | - | 꺼짐 | 컷아웃의 계단진 가장자리를 화면의 안티에일리어싱으로 다듬습니다 |
| **가장자리 선명도** | `_AlphaToCoverageSharpness` | 실수 | 0.25 ~ 4 | 1 | 다듬는 폭입니다 |
| **정면 불투명도** | `_AlphaDirectionalFront` | 실수 | 0 ~ 1 | 1 | 선택한 방향 기준의 정면에서 볼 때의 불투명도입니다 |
| **후면 불투명도** | `_AlphaDirectionalBack` | 실수 | 0 ~ 1 | 1 | 선택한 방향 기준의 후면에서 볼 때의 불투명도입니다 |
| **왼쪽 불투명도** | `_AlphaDirectionalLeft` | 실수 | 0 ~ 1 | 1 | 선택한 방향 기준의 왼쪽에서 볼 때의 불투명도입니다 |
| **오른쪽 불투명도** | `_AlphaDirectionalRight` | 실수 | 0 ~ 1 | 1 | 선택한 방향 기준의 오른쪽에서 볼 때의 불투명도입니다 |
| **위쪽 불투명도** | `_AlphaDirectionalUp` | 실수 | 0 ~ 1 | 1 | 선택한 방향 기준의 위쪽에서 볼 때의 불투명도입니다 |
| **아래쪽 불투명도** | `_AlphaDirectionalDown` | 실수 | 0 ~ 1 | 1 | 선택한 방향 기준의 아래쪽에서 볼 때의 불투명도입니다 |
| **방향 전환 흐리게** | `_AlphaDirectionalSoftness` | 실수 | 0 ~ 1 | 0.5 | 여섯 방향 사이를 섞는 폭입니다 |
| **방향 기준** | `_AlphaDirectionalFrame` | 선택 | Object / Face Provider | Object | Object는 메시 로컬 축을 사용합니다 |
| **정면 축 (로컬)** | `_AlphaDirectionalForwardOS` | 실수 | 네 값 | 0, 0, 1, 0 | Object 기준에서 정면으로 사용할 로컬 축입니다 |
| **위쪽 축 (로컬)** | `_AlphaDirectionalUpOS` | 실수 | 네 값 | 0, 1, 0, 0 | Object 기준에서 위쪽으로 사용할 로컬 축입니다 |
| **뷰 영역 마스크 강도** | `_AlphaViewMaskStrength` | 실수 | 0 ~ 1 | 0 | 네 영역 마스크가 방향성 알파에 미치는 강도입니다 |
| **뷰 영역 마스크 가중치** | `_AlphaViewMaskRegions` | 실수 | 네 값 | 1, 1, 1, 1 | 공용 Region Mask의 네 채널 가중치입니다 |
| **뷰 영역 마스크 반전** | `_AlphaViewMaskInvert` | 켜기/끄기 | - | 꺼짐 | 선택한 영역 결과를 반전합니다 |
| **카메라 깊이 컷오프** | `_TransparentDepthPrepassCutoff` | 실수 | 0 ~ 1 | 0.5 | 투명 표면이 카메라 깊이 텍스처에 남길 실루엣을 자르는 기준입니다 |
| **알파 합성 방식** | `_AlphaMaskBlendMode` | 선택 | Multiply / Replace / Add / Subtract | Multiply | 베이스 알파와 마스크를 합치는 방식입니다 |
| **마스크 값 배율** | `_AlphaMaskScale` | 실수 | - | 1 | 채널·반전·리맵·페더·그라데이션 처리 뒤의 마스크 값에 곱합니다 |
| **마스크 값 오프셋** | `_AlphaMaskOffset` | 실수 | - | 0 | 마스크 값 배율을 적용한 뒤 더합니다 |
| **가까운 쪽 · 완전히 사라지는 거리** | `_AlphaFadeNearStart` | 실수 | 0 ~ 5 | 0 | 카메라가 이 거리보다 가까우면 완전히 사라집니다 |
| **가까운 쪽 · 완전히 보이는 거리** | `_AlphaFadeNearEnd` | 실수 | 0 ~ 5 | 0 | 카메라가 이 거리보다 멀면 원래대로 보입니다 |
| **먼 쪽 · 옅어지기 시작하는 거리** | `_AlphaFadeFarStart` | 실수 | 0 ~ 200 | 200 | 카메라가 이 거리보다 멀어지면 옅어지기 시작합니다 |
| **먼 쪽 · 완전히 사라지는 거리** | `_AlphaFadeFarEnd` | 실수 | 0 ~ 200 | 200 | 카메라가 이 거리보다 멀면 완전히 사라집니다 |
| **정면 불투명도** | `_AlphaFresnelFacing` | 실수 | 0 ~ 1 | 1 | 카메라를 똑바로 마주 본 면의 불투명도입니다 |
| **가장자리 불투명도** | `_AlphaFresnelEdge` | 실수 | 0 ~ 1 | 0 | 실루엣 가장자리의 불투명도입니다 |
| **가장자리 폭** | `_AlphaFresnelPower` | 실수 | 0.1 ~ 10 | 3 | 정면에서 가장자리로 넘어가는 속도입니다 |

## 스텐실 설정 {#스텐실-설정}


### 표면 스텐실 {#스텐실-설정-surface}

| 인스펙터 라벨 | 프로퍼티 | 형식 | 범위 | 기본값 | 하는 일 |
|---|---|---|---|---|---|
| **기준값** | `_StencilRef` | 정수 | 0 ~ 255 | 0 | 일반 패스가 스텐실 버퍼와 비교·기록하는 기준값(0-255)입니다 |
| **읽기 마스크** | `_StencilReadMask` | 정수 | 0 ~ 255 | 255 | 스텐실을 비교할 때 참조하는 비트 마스크입니다 |
| **쓰기 마스크** | `_StencilWriteMask` | 정수 | 0 ~ 255 | 255 | 스텐실에 기록할 때 쓰는 비트 마스크입니다 |
| **비교** | `_StencilComp` | 선택 | Disabled / Never / Less / Equal / LessEqual / Greater / NotEqual / GreaterEqual / Always | Always | 스텐실 비교 함수입니다 |
| **통과 동작** | `_StencilPass` | 선택 | Keep / Zero / Replace / IncrementSaturate / DecrementSaturate / Invert / IncrementWrap / DecrementWrap | Keep | 스텐실·깊이 검사를 모두 통과했을 때 버퍼에 수행할 동작입니다 |
| **실패 동작** | `_StencilFail` | 선택 | Keep / Zero / Replace / IncrementSaturate / DecrementSaturate / Invert / IncrementWrap / DecrementWrap | Keep | 스텐실 검사에 실패했을 때 버퍼에 수행할 동작입니다 |
| **깊이 실패 동작** | `_StencilZFail` | 선택 | Keep / Zero / Replace / IncrementSaturate / DecrementSaturate / Invert / IncrementWrap / DecrementWrap | Keep | 스텐실은 통과했지만 깊이 검사에 실패했을 때 수행할 동작입니다 |

### 외곽선 스텐실 {#스텐실-설정-outline}

| 인스펙터 라벨 | 프로퍼티 | 형식 | 범위 | 기본값 | 하는 일 |
|---|---|---|---|---|---|
| **스텐실 참조값** | `_OutlineStencilRef` | 정수 | 0 ~ 255 | 0 | 외곽선 패스가 사용하는 스텐실 값입니다 |
| **스텐실 읽기 마스크** | `_OutlineStencilReadMask` | 정수 | 0 ~ 255 | 255 | 스텐실 버퍼를 읽을 때 적용할 비트 마스크입니다 |
| **스텐실 쓰기 마스크** | `_OutlineStencilWriteMask` | 정수 | 0 ~ 255 | 255 | 스텐실 버퍼에 기록할 때 적용할 비트 마스크입니다 |
| **스텐실 비교** | `_OutlineStencilComp` | 선택 | Disabled / Never / Less / Equal / LessEqual / Greater / NotEqual / GreaterEqual / Always | Always | 스텐실 값을 어떻게 비교해 픽셀을 통과시킬지 정합니다 |
| **스텐실 통과 동작** | `_OutlineStencilPass` | 선택 | Keep / Zero / Replace / IncrementSaturate / DecrementSaturate / Invert / IncrementWrap / DecrementWrap | Keep | 스텐실과 깊이 테스트를 모두 통과했을 때 스텐실 버퍼에 할 동작입니다 |
| **스텐실 실패 동작** | `_OutlineStencilFail` | 선택 | Keep / Zero / Replace / IncrementSaturate / DecrementSaturate / Invert / IncrementWrap / DecrementWrap | Keep | 스텐실 테스트에 실패했을 때 스텐실 버퍼에 할 동작입니다 |
| **깊이 실패 동작** | `_OutlineStencilZFail` | 선택 | Keep / Zero / Replace / IncrementSaturate / DecrementSaturate / Invert / IncrementWrap / DecrementWrap | Keep | 스텐실은 통과했지만 깊이 테스트에 실패했을 때의 동작입니다 |
| **컬러 마스크** | `_OutlineColorMask` | 정수 | 0 ~ 15 | 15 | 외곽선 패스가 기록할 컬러 채널입니다 |

## 고급 렌더링 {#고급-렌더링}

Unity 재질의 GPU Instancing과 Double Sided Global Illumination 설정이 표시됩니다.


## 전체 효과 {#전체-효과}

| 인스펙터 라벨 | 프로퍼티 | 형식 | 범위 | 기본값 | 하는 일 |
|---|---|---|---|---|---|
| **전체 효과** | `_AllEffectsEnabled` | 켜기/끄기 | - | 켜짐 | - |

## 렌더 비활성화 (이 재질을 그리지 않음) {#렌더-비활성화-이-재질을-그리지-않음}

재질의 렌더 패스를 켜고 끄는 설정입니다. 셰이더 숫자 프로퍼티가 아닌 재질의 패스 상태로 저장됩니다.


## 관련 페이지

- [기본 설정 사용 가이드](/guides/basics)
- [텍스처 슬롯 공통 UI](/guides/texture-modules) — 맵·마스크 슬롯 안의 채널·리맵·UV 항목
- [문제 해결](/troubleshooting)
