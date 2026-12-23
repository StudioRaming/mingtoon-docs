---
id: intro
title: MingToon 소개
sidebar_label: 소개
slug: /
---

# MingToon

> 이 페이지는 MingToon이 무엇인지 설명합니다.
> 바로 시작하려면 [설치](/getting-started/installation)로 가세요.

## 한 줄 요약

MingToon은 VRChat과 Warudo 아바타를 위한 캐릭터 툰 셰이더입니다.
얼굴 그림자, 표면의 색과 질감, 실루엣을 한 인스펙터에서 다룹니다.
재질은 하나씩 만들고, 아바타 전체는 MingToon Manager로 맞춥니다.

## 처음이라면 이 순서로

1. [설치](/getting-started/installation) — Unity 버전을 맞추고 Atelier Manager로 설치합니다.
2. [Manager로 처음 시작하기](/getting-started/first-material) — 아바타 한 대를 변환합니다.
3. [기본 설정 가이드](/guides/basics) — 색과 밝기를 잡습니다.
4. [조명과 그림자](/guides/light-and-shadow) — 그림자 경계를 다듬습니다.

## 무엇이 달라지나

![같은 아바타 얼굴을 변환 전과 변환 후로 나란히 렌더한 비교 이미지](/img/intro/intro-01-before-after.png)

### 그림자를 세 종류로 나눠 씁니다

표면의 굴곡이 만드는 그림자는 **형태 그림자**입니다.
실시간 라이트가 드리우는 그림자는 **캐스트 섀도우**입니다.
카메라가 재는 앞뒤 정보를 읽는 그림자는 **깊이 그림자**입니다.
자세한 것은 [조명과 그림자](/guides/light-and-shadow)와 [깊이 기반 효과](/guides/depth-effects)를 보세요.

### 색과 질감을 층으로 쌓습니다

텍스처, 노멀맵, 매트캡(구슬 그림 한 장으로 광택을 흉내 내는 방식)을 겹칩니다.
마스크(효과를 적용할 부분만 흰색으로 칠한 흑백 이미지)로 범위를 나눕니다.
자세한 것은 [디테일 맵](/guides/detail-maps), [그림자 패턴 (스크린톤)](/guides/shadow-pattern), [아웃라인](/guides/outline)을 보세요.

### 업로드할 때 자동으로 가벼워집니다

편집 중에는 모든 기능을 켤 수 있는 무거운 셰이더를 씁니다.
VRC SDK 업로드나 WARUDO 모드 빌드를 실행하면 쓰는 기능만 남깁니다.
자세한 것은 [빌드 시 자동 최적화](/workflow/build-optimization)를 보세요.

## 인스펙터 8개 탭과 문서

전체 설정은 자주 만지는 순서대로 **8개 탭**으로 정리되어 있습니다. 간단 모드에서 시작하는 방법은 [인스펙터 사용법](/guides/inspector)을 참고하세요.

| 인스펙터 탭 | 담기는 기능 | 문서 |
|---|---|---|
| **기본** | 기본 표면 · 추가 텍스처 · 알파 · 표면 렌더링 · 라이팅 · 마스터 조정 | [기본 설정 가이드](/guides/basics) · [레퍼런스](/reference/basics) |
| **그림자** | 형태 그림자 · 캐스트 섀도우 · 그림자 색 · 스크린톤 패턴 | [조명과 그림자](/guides/light-and-shadow) · [레퍼런스](/reference/light-and-shadow) |
| **재질** | 노멀맵 · 매트캡(밝기 경계·흐리게 포함) · PBR · 툰 스페큘러 · 영역 마스크 · 털(퍼) | [재질 · 디테일 맵](/guides/detail-maps) · [털 (퍼)](/guides/fur) · [레퍼런스](/reference/detail-maps) |
| **림** | 림 라이트 · 엣지 림 · 역광 · 앞광 · 그림자 반사광 | [림](/guides/rim) · [레퍼런스](/reference/rim) |
| **효과** | **디테일 맵(0.1.18)** · 발광 · 글리터 | [디테일 맵](/guides/detail-maps#디테일-맵-0118) · [레퍼런스](/reference/detail-maps) |
| **캐릭터** | 페이스 셰이딩 · 얼굴 SDF · **헤어 하이라이트** · **앞머리 스텐실 투과** · 노멀 아웃라인 · 높이 그라데이션 | [캐릭터 표현](/guides/character) · [아웃라인](/guides/outline) |
| **화면** | 깊이 림라이트 · 깊이 그림자 · SSAO(반경·바이어스 상단 노출) · 이너 아웃라인 | [깊이 기반 효과](/guides/depth-effects) · [레퍼런스](/reference/depth-effects) |
| **고급** | 전체 효과 · 렌더 비활성화 · 스텐실 · 렌더 상태 | [인스펙터 사용법](/guides/inspector) · [레퍼런스](/reference/basics) |

:::info[개발 중인 Early Access 제품입니다]
정식 출시 전까지 기능, 화면, 렌더 결과가 바뀌거나 추가·제거될 수 있습니다. 변경은 패치노트로 알립니다.
Unity Atelier Manager에서 **Core (무료, BRP)** · **Core (상업, BRP)** · **URP Addon** 세 가지 패키지로 배포됩니다. 비상업 사용은 무료이고, 수익화 방송·영상이나 판매에는 상업 라이선스가 필요합니다.
[현재 제한과 릴리스](/limitations)와 [라이선스 안내](/legal/beta-license)를 먼저 읽어 주세요.
:::

## 도움 받을 곳

[Atelier 판매 페이지](https://atelier.io.kr/atelier/asset/raming/34) · [공식 Discord 서버](https://discord.gg/Zsj6pkWKKs)

버그는 Discord의 버그 제보 채널로 보내 주세요.
아래 다섯 가지를 같이 적으면 재현이 빨라집니다.

1. Unity 버전과 대상 플랫폼 (VRChat PC / Warudo / 일반 Unity)
2. 렌더 파이프라인 (BRP / URP 12.x)
3. MingToon 버전 (Manager 헤더의 버전 표시값)
4. Console 로그 전문
5. 재현 순서
