---
id: character
title: 캐릭터 표현
sidebar_position: 6
---

# 캐릭터 표현

얼굴과 캐릭터 전체를 대상으로 하는 항목입니다.

이 페이지는 값을 찾는 표입니다. 켜는 순서가 필요하면 [캐릭터 표현 가이드](/guides/character)를 보세요.

제목과 차례는 인스펙터의 섹션 이름과 표시 순서를 그대로 따릅니다.

맵과 마스크 슬롯 안의 항목은 모든 슬롯이 같습니다.
채널·리맵·페더·마스크 UV는 [텍스처 슬롯 공통 UI](/guides/texture-modules)에 한 번만 적었습니다.

## 페이스/헤어 셰이딩 {#페이스헤어-셰이딩}

| 인스펙터 라벨 | 프로퍼티 | 형식 | 범위 | 기본값 | 하는 일 |
|---|---|---|---|---|---|
| **페이스 셰이딩 모듈** | `_FaceShadingEnabled` | 켜기/끄기 | - | 꺼짐 | 얼굴·헤어 음영 모듈을 켭니다 |

### 얼굴 영역 {#페이스헤어-셰이딩-face_area}

| 인스펙터 라벨 | 프로퍼티 | 형식 | 범위 | 기본값 | 하는 일 |
|---|---|---|---|---|---|
| **얼굴 영역 마스크 사용** | `_FaceAreaMaskEnabled` | 켜기/끄기 | - | 꺼짐 | 머리와 몸이 한 머티리얼에 섞여 있을 때 어디까지가 얼굴인지 텍스처로 지정합니다 |
| **버텍스 페인트로 얼굴 영역 지정** | `_FaceAreaVertexMaskEnabled` | 켜기/끄기 | - | 꺼짐 | 얼굴 페인트 도구의 버텍스 값을 얼굴 영역으로 사용합니다 |
| **얼굴 영역 마스크** | `_FaceAreaMask` | 텍스처 | - | 없음 | 텍스처로 얼굴 범위를 정합니다 |

### 얼굴 노멀 (프록시) {#페이스헤어-셰이딩-face_normal}

| 인스펙터 라벨 | 프로퍼티 | 형식 | 범위 | 기본값 | 하는 일 |
|---|---|---|---|---|---|
| **프록시 노멀 사용** | `_FaceAreaProxyMaskEnabled` | 켜기/끄기 | - | 꺼짐 | 머리를 감싼 프록시 도형의 매끈한 노멀을 얼굴 정점에 옮깁니다 |
| **프록시 노멀 강도** | `_FaceNormalFlattenAmount` | 실수 | 0 ~ 1 | 0 | 원본 메시 노멀과 프록시 노멀을 원본 재질에서 실시간으로 한 번 섞습니다 |
| **프록시 모양** | `_FaceProxyShape` | 선택 | Sphere / Cylinder / Capsule / Plane | Plane | 얼굴의 각 정점은 이 도형 표면에서 가장 가까운 점의 노멀을 받습니다 |
| **프록시 중심** | `_FaceProxyCenterOS` | 실수 | 네 값 | 0, 0, 0, 1 | 구·캡슐·원기둥 프록시의 중심(메시 좌표)입니다 |
| **프록시 반지름** | `_FaceProxyRadiusOS` | 실수 | 0.001 ~ 2 | 0.12 | 구·원기둥·캡슐 프록시의 반지름입니다 |
| **프록시 스케일 (메시 XYZ)** | `_FaceProxyScaleOS` | 실수 | 네 값 | 1, 1, 1, 0 | 프록시 볼륨을 메시 로컬 X·Y·Z 축으로 따로 늘리거나 줄입니다 |
| **프록시 축 (0 = 자동)** | `_FaceProxyAxisOS` | 실수 | 네 값 | 0, 1, 0, 0 | Cylinder·Capsule의 길이 방향입니다 |
| **프록시 길이** | `_FaceProxyHeightOS` | 실수 | 0.001 ~ 4 | 0.3 | Cylinder에서는 원통의 전체 높이입니다 |
| **프록시 경계 흐리게** | `_FaceProxyEdgeSoftness` | 실수 | 0 ~ 1 | 0.15 | 선택한 프록시 볼륨 경계에서 얼굴 영역이 몇 %의 반지름에 걸쳐 서서히 사라질지 정합니다 |
| **그림자 노멀맵 영향** | `_FaceShadowNormalMapInfluence` | 실수 | 0 ~ 1 | 0 | 커스텀 얼굴 노멀이 적용된 영역의 형태 그림자 경계에 노멀맵을 얼마나 다시 섞을지 정합니다 |

### SDF 명암 {#페이스헤어-셰이딩-face_sdf}

| 인스펙터 라벨 | 프로퍼티 | 형식 | 범위 | 기본값 | 하는 일 |
|---|---|---|---|---|---|
| **SDF 얼굴 그림자 사용** | `_FaceSdfEnabled` | 켜기/끄기 | - | 꺼짐 | 방향성 SDF로 얼굴 형태 그림자를 만듭니다 |
| **SDF 맵 형식** | `_FaceSdfMode` | 선택 | Packed RGBA / Single Channel Mirrored U | Packed RGBA | Packed RGBA(0, 기본값)는 R/G=좌우, B/A=상하입니다 |
| **단일 채널 SDF 맵 (R/그레이스케일, 좌우 미러)** | `_FaceSdfMap` | 텍스처 | - | 없음 | 4방향 SDF 맵 (RG 좌우 / BA 상하) |
| **SDF 좌표** | `_FaceMapUvMode` | 실수 | - | 1 | Base Texture UV(0)는 기존 UV 섬, Baked Front UV7(1, 기본값)은 정면 연속… |
| **SDF 그림자 양** | `_FaceSdfShadowAmount` | 실수 | 0 ~ 1 | 1 | SDF 어두운 영역의 최종 강도입니다 |
| **경계 이동** | `_FaceSdfThresholdOffset` | 실수 | -1 ~ 1 | 0 | 그림자가 시작되는 시점을 이동합니다 |
| **경계 흐리게** | `_FaceSdfSoftness` | 실수 | 0.001 ~ 0.5 | 0.04 | 밝음과 그림자 전환 폭입니다 |
| **좌우 영향** | `_FaceSdfHorizontalStrength` | 실수 | 0 ~ 1 | 1 | 좌우 조명 반응량입니다 |
| **상하 영향** | `_FaceSdfVerticalStrength` | 실수 | 0 ~ 1 | 1 | 상하 조명 반응량입니다 |
| **SDF 적용 마스크 사용** | `_FaceSdfMaskEnabled` | 켜기/끄기 | - | 꺼짐 | 귀·뒤통수처럼 SDF를 받지 않을 부분을 마스크로 제외합니다 |
| **SDF 적용 영역** | `_FaceSdfMask` | 텍스처 | - | 없음 | 카드의 UV 소스에서 고른 UV로 읽습니다 |
| **SDF 마스크 강도** | `_FaceSdfMaskStrength` | 실수 | 0 ~ 1 | 1 | 마스크 제한 강도입니다 |
| **공용 가로 스케일** | `_FaceMapScaleX` | 실수 | 0.1 ~ 4 | 0.5 | 텍스처 중심 기준 가로 스케일입니다 |
| **공용 세로 스케일** | `_FaceMapScaleY` | 실수 | 0.1 ~ 4 | 0.5 | 텍스처 중심 기준 세로 스케일입니다 |
| **공용 가로 위치** | `_FaceMapOffsetX` | 실수 | -1 ~ 1 | 0 | 스케일 후 SDF를 가로 이동합니다 |
| **공용 세로 위치** | `_FaceMapOffsetY` | 실수 | -1 ~ 1 | 0 | 스케일 후 SDF를 세로 이동합니다 |

### 얼굴 형태 그림자 {#페이스헤어-셰이딩-face_shape}

| 인스펙터 라벨 | 프로퍼티 | 형식 | 범위 | 기본값 | 하는 일 |
|---|---|---|---|---|---|
| **형태 그림자** | `_FormShadowEnabled` | 켜기/끄기 | - | 켜짐 | 빛 방향에 따라 지는 형태 그림자(툰 음영)를 켜고 끕니다 |
| **얼굴 그림자 제거 (SDF 포함)** | `_FaceFormShadowLift` | 실수 | 0 ~ 1 | 0 | 1이면 얼굴 영역의 형태 그림자를 완전히 지웁니다 |
| **얼굴 경계** | `_FaceFormShadowMidPoint` | 실수 | -1 ~ 1 | 0 | 얼굴 영역에만 적용되는 형태 그림자 경계입니다 |
| **얼굴 흐리게** | `_FaceFormShadowSoftness` | 실수 | 0.001 ~ 2 | 0.15 | 얼굴 영역 형태 그림자 경계의 번짐 폭입니다 |

### 그림자 방식 {#페이스헤어-셰이딩-face_shadow}

| 인스펙터 라벨 | 프로퍼티 | 형식 | 범위 | 기본값 | 하는 일 |
|---|---|---|---|---|---|
| **얼굴용 자동 보정** | `_DepthShadowFaceAssistEnabled` | 켜기/끄기 | - | 꺼짐 | 켜면 이 머티리얼 전체를 얼굴로 보고 MingToon 뎁스 그림자에 얼굴 규칙을 씁니다: 그림자 폭 상한… |
| **얼굴 자체 캐스트 사용** | `_FaceShadowCasterEnabled` | 켜기/끄기 | - | 켜짐 | 이 머티리얼의 얼굴 영역이 실시간 그림자를 드리울지 정합니다 |
| **실제 그림자 캐스터 오프셋** | `_FaceShadowCasterOffset` | 실수 | -0.05 ~ 0.05 | 0 | 얼굴 영역의 그림자 캐스터를 노멀 방향으로 밀어, 실시간 그림자가 얼굴 자신과 겹치는 정도를 조정합니다 |
| **깊이 꺼짐 시 캐스터 오프셋 해제** | `_FaceDepthOffProjectedShadowEnabled` | 켜기/끄기 | - | 꺼짐 | 켜면 깊이 효과 마스터가 꺼져 있거나 '깊이 가용성'이 Force Off인 동안 위의 캐스터 오프셋을 0으로… |
| **얼굴 그림자 바이어스** | `_FaceShadowBias` | 실수 | 0 ~ 0.1 | 0 | URP 전용 그림자를 얼굴 영역이 받을 때 그룹의 바이어스에 더하는 값입니다(단위 m, 0.01은 1cm) |
| **그림자 방향을 얼굴에 고정** | `_DepthShadowFaceFixedDirection` | 실수 | 0 ~ 1 | 0 | 0은 실제 조명 방향, 1은 얼굴의 로컬 위쪽 방향을 사용합니다 |

### 고급 (정면 축·깊이) {#페이스헤어-셰이딩-face_detail}

| 인스펙터 라벨 | 프로퍼티 | 형식 | 범위 | 기본값 | 하는 일 |
|---|---|---|---|---|---|
| **얼굴 정면 축 (보통 0, 0, 1)** | `_FaceForwardDirectionOS` | 실수 | 네 값 | 0, 0, 1, 0 | 얼굴이 바라보는 방향을 오브젝트 좌표로 지정합니다 |
| **얼굴 수신 평면 자동 보정** | `_FaceDepthAutoCorrection` | 켜기/끄기 | - | 켜짐 | 얼굴 영역에서 2D 뎁스 그림자와 SSAO가 그림자를 받는 면을 얼굴 정면 축 쪽으로 세우고, 아래… |
| **얼굴 수신 평면 오프셋** | `_FaceDepthReceiverOffset` | 실수 | 0 ~ 0.2 | 0.002 | 자동 보정이 켜져 있을 때 얼굴이 그림자를 받는 면을 카메라에서 이만큼 뒤로 밉니다 |
| **카메라 깊이에서 얼굴 제외 (실험적)** | `_FaceDepthSourceExcluded` | 켜기/끄기 | - | 꺼짐 | 자동 보정이 켜져 있을 때 얼굴 영역 픽셀을 카메라 깊이 텍스처에 기록하지 않습니다 |
| **SDF 테스트 표시** | `_FaceSdfTestMode` | 켜기/끄기 | - | 꺼짐 | 조명을 무시하고 원본 SDF를 그레이스케일로 표시해 정렬·채널을 진단합니다 |
| **테스트 표시 채널** | `_FaceSdfTestChannel` | 선택 | R / G / B / A / Maximum | Maximum | R=좌, G=우, B=위, A=아래입니다 |
| **수신면 밀기** | `_DepthShadowReceiverPushback` | 실수 | 0 ~ 0.1 | 0 | 깊이 그림자가 켜져 있을 때 이 재질의 카메라 깊이 기록과 깊이 그림자 판정용 수신면을 함께 뒤로 밉니다 |

## 캐릭터 높이 그라데이션 {#캐릭터-높이-그라데이션}

| 인스펙터 라벨 | 프로퍼티 | 형식 | 범위 | 기본값 | 하는 일 |
|---|---|---|---|---|---|
| **캐릭터 높이 그라데이션** | `_CharacterHeightGradientEnabled` | 켜기/끄기 | - | 꺼짐 | 캐릭터 높이에 따라 아래쪽과 위쪽을 다른 색으로 물들이는 그라데이션을 켭니다 |
| **캐릭터 높이 방향** | `_CharacterHeightGradientDirection` | 선택 | Bottom To Top / Top To Bottom | Bottom To Top | - |
| **아래쪽 색** | `_CharacterHeightLowColor` | 색상 | - | 0.67, 0.5, 0.47, 1 | 캐릭터 아래쪽에 물드는 색입니다 |
| **위쪽 색** | `_CharacterHeightHighColor` | 색상 | - | 흰색 | 캐릭터 위쪽에 물드는 색입니다 |
| **영향도** | `_CharacterHeightGradientParams.w` | 실수 | 0 ~ 1 | 0.67 | - |
| **경계 높이** | `_CharacterHeightGradientParams.x` | 실수 | 0 ~ 1 | 0.41 | 두 색이 절반씩 섞이는 높이입니다 |
| **경계 흐리게** | `_CharacterHeightGradientParams.y` | 실수 | 0 ~ 1 | 0.28 | 경계를 기준으로 퍼지는 폭입니다 |
| **곡선 지수** | `_CharacterHeightGradientParams.z` | 실수 | 0.1 ~ 8 | 1 | - |

## 관련 페이지

- [캐릭터 표현 사용 가이드](/guides/character)
- [텍스처 슬롯 공통 UI](/guides/texture-modules) — 맵·마스크 슬롯 안의 채널·리맵·UV 항목
- [문제 해결](/troubleshooting)
