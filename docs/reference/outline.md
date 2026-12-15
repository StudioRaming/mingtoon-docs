---
id: outline
title: 아웃라인
sidebar_position: 7
---

# 아웃라인

메시를 확장해 그리는 외곽선 항목입니다. 카메라 깊이를 쓰지 않습니다.

이 페이지는 값을 찾는 표입니다. 켜는 순서가 필요하면 [아웃라인 가이드](/guides/outline)를 보세요.

제목과 차례는 인스펙터의 섹션 이름과 표시 순서를 그대로 따릅니다.

맵과 마스크 슬롯 안의 항목은 모든 슬롯이 같습니다.
채널·리맵·페더·마스크 UV는 [텍스처 슬롯 공통 UI](/guides/texture-modules)에 한 번만 적었습니다.

## 윤곽선 굵기 (노멀 아웃라인) {#노멀-아웃라인}

기존 아웃라인 호환 게이트가 꺼져 있으면 아웃라인 호환 게이트 켜기로 복구한 뒤 굵기를 조절합니다.

| 인스펙터 라벨 | 프로퍼티 | 형식 | 범위 | 기본값 | 하는 일 |
|---|---|---|---|---|---|
| **노멀 아웃라인 사용** | `_OutlineHullEnabled` | 켜기/끄기 | - | 켜짐 | 메시를 노멀 방향으로 확장해 선을 그립니다 |

### 색과 폭 {#노멀-아웃라인-core}

| 인스펙터 라벨 | 프로퍼티 | 형식 | 범위 | 기본값 | 하는 일 |
|---|---|---|---|---|---|
| **아웃라인 색상** | `_OutlineHullColor` | 색상 | - | 0.6626, 0.6548, 0.7799, 1 | 노멀 아웃라인 선의 색입니다 |
| **색상 감마** | `_OutlineHullColorGamma` | 실수 | 0.1 ~ 3 | 1 | 아웃라인 색의 밝기 축에 감마를 적용합니다 |
| **아웃라인 색 혼합** | `_OutlineHullColorBlendMode` | 선택 | Normal / Multiply | Multiply | 아웃라인 기본색에 색상을 섞는 방식입니다 |
| **아웃라인 색 혼합 세기** | `_OutlineHullColorBlendOpacity` | 실수 | 0 ~ 1 | 1 | 선택한 혼합 방식이 아웃라인 기본색에 적용되는 세기입니다 |
| **아웃라인 폭** | `_OutlineHullWidth` | 실수 | 0 ~ 10 | 1 | 아웃라인의 굵기입니다 |

### 폭 마스크 {#노멀-아웃라인-width_mask}

| 인스펙터 라벨 | 프로퍼티 | 형식 | 범위 | 기본값 | 하는 일 |
|---|---|---|---|---|---|
| **아웃라인 폭 마스크** | `_OutlineHullWidthMask` | 텍스처 | - | 없음 | - |
| **아웃라인 폭 마스크** | `_OutlineHullWidthMaskEnabled` | 실수 | - | 0 | - |
| **아웃라인 폭 마스크 UV** | `_OutlineHullWidthMask_UVMode` | 선택 | UV0 / UV1 / UV2 / UV3 | UV0 | - |
| **아웃라인 폭 마스크 채널** | `_OutlineHullWidthMaskChannel` | 선택 | R / G / B / A / Luma | R | - |

### 압력과 페인트 {#노멀-아웃라인-pressure}

| 인스펙터 라벨 | 프로퍼티 | 형식 | 범위 | 기본값 | 하는 일 |
|---|---|---|---|---|---|
| **버텍스 컬러 알파(VertexAlpha)로 전환** | `_OutlineHullPressureSource` | 선택 | Constant / VertexAlpha / VertexRed / WidthMask / OutlineNormalUV8 | Constant | 선 굵기를 조절할 페인팅 채널을 고릅니다 |
| **노멀 아웃라인에 적용** | `_OutlineHullPressureApply` | 켜기/끄기 | - | 켜짐 | 페인팅한 압력을 노멀 아웃라인 굵기에 반영합니다 |
| **압력 대비** | `_OutlineHullPressureContrast` | 실수 | -4 ~ 4 | 2 | 압력 값을 지수로 눌러 선 굵기 차이를 키웁니다 |

### 조명 반응 {#노멀-아웃라인-lighting}

| 인스펙터 라벨 | 프로퍼티 | 형식 | 범위 | 기본값 | 하는 일 |
|---|---|---|---|---|---|
| **라이트볼륨 색상 반영** | `_OutlineHullSceneLightInfluence` | 실수 | 0 ~ 1 | 1 | 월드 라이트볼륨의 기본 색과 밝기(L0)를 아웃라인 선에 얼마나 곱할지입니다 |
| **베이스맵 따라가기** | `_OutlineHullFollowBase` | 켜기/끄기 | - | 켜짐 | 베이스맵과 모든 텍스처 레이어를 합성한 RGB를 아웃라인 기본색으로 사용합니다 |
| **알파 따라가기** | `_OutlineHullFollowAlpha` | 켜기/끄기 | - | 꺼짐 | 켜면 원본 표면 알파를 외곽선 출력에 반영합니다 |
| **렌더 적용** | `_OutlineIncludeFormShadow` | 켜기/끄기 | - | 켜짐 | 형태 그림자·림·전면광을 외곽선에 적용합니다 |
| **전면광 색상** | `_OutlineLitColor` | 색상 | - | 흰색 | 렌더 적용이 켜져 있을 때 전면광에 섞을 색입니다 |
| **전면광 세기** | `_OutlineLitColorStrength` | 실수 | 0 ~ 1 | 0 | 표면 법선과 주광 방향의 내적을 0~1로 제한한 값으로 전면광 색을 섞는 양입니다 |

### 손그림 떨림 {#노멀-아웃라인-line_boil}

| 인스펙터 라벨 | 프로퍼티 | 형식 | 범위 | 기본값 | 하는 일 |
|---|---|---|---|---|---|
| **손그림 떨림 (Line Boil)** | `_OutlineBoilEnabled` | 켜기/끄기 | - | 꺼짐 | 셀 애니메이션처럼 아웃라인 굵기를 일정 프레임 간격으로 미세하게 흔들어 손그림 질감을 만듭니다 |
| **강도** | `_OutlineBoilAmount` | 실수 | 0 ~ 1 | 0.25 | 손그림 떨림으로 선 굵기가 변하는 폭입니다 |
| **프레임 레이트 (FPS)** | `_OutlineBoilFps` | 실수 | 1 ~ 24 | 8 | 선 떨림이 다음 패턴으로 넘어가는 초당 프레임 수입니다 |
| **패턴 크기** | `_OutlineBoilScale` | 실수 | 1 ~ 100 | 25 | 모델 로컬 좌표 기준 떨림 노이즈의 공간 주파수입니다 |
| **내부선에도 적용** | `_OutlineBoilInnerEdge` | 켜기/끄기 | - | 켜짐 | 켜 두면 외곽선뿐만 아니라 Inner Depth Edge(내부선)도 같은 3D 노이즈와 프레임 박자로 함께… |

### 외곽선 옵션 {#노멀-아웃라인-outline_options}

| 인스펙터 라벨 | 프로퍼티 | 형식 | 범위 | 기본값 | 하는 일 |
|---|---|---|---|---|---|
| **폭 모드** | `_OutlineHullWidthMode` | 선택 | PixelStable / WorldSpace | WorldSpace | PixelStable은 화면 픽셀 기준이라 거리와 무관하게 선 두께가 일정하고, WorldSpace는 월드… |
| **노멀 소스** | `_OutlineHullNormalSource` | 선택 | MeshNormal / VertexColorTS / UV8TS | MeshNormal | 외곽선을 어느 방향으로 밀어낼지 정합니다 |
| **지정 벡터 방향 사용** | `_OutlineVectorEnabled` | 켜기/끄기 | - | 꺼짐 | 외곽선을 밀어낼 방향을 텍스처로 직접 지정합니다 |
| **아웃라인 벡터 텍스처** | `_OutlineVectorTex` | 텍스처 | - | 없음 | - |
| **벡터 UV** | `_OutlineVectorUVMode` | 선택 | UV0 / UV1 / UV2 / UV3 | UV0 | 외곽선 방향 텍스처를 읽을 UV 채널입니다 |
| **벡터 스케일** | `_OutlineVectorScale` | 실수 | -10 ~ 10 | 1 | 지정한 방향 벡터의 세기입니다 |
| **깊이 바이어스** | `_OutlineHullZBias` | 실수 | -0.1 ~ 0.1 | 0 | 노멀 아웃라인 전체를 카메라 쪽으로 당기거나 뒤로 밀어 다른 파츠에 파묻힌 외곽선을 꺼냅니다 |
| **내부선 억제 오프셋** | `_OutlineHullSurfaceSink` | 실수 | 0 ~ 1 | 0.004 | - |
| **DOF에서 아웃라인 보호** | `_OutlineHullDofProtection` | 켜기/끄기 | - | 켜짐 | 아웃라인이 깊이를 기록해 피사계 심도(DOF) 블러가 선을 지우지 못하게 보호합니다 |
| **원거리 최소 픽셀** | `_OutlineDistanceMinPixels` | 실수 | 0 ~ 4 | 0.95 | 멀리 있어도 아웃라인이 이 화면 픽셀 수보다 가늘어지지 않게 유지합니다 |

## 관련 페이지

- [아웃라인 사용 가이드](/guides/outline)
- [텍스처 슬롯 공통 UI](/guides/texture-modules) — 맵·마스크 슬롯 안의 채널·리맵·UV 항목
- [문제 해결](/troubleshooting)
