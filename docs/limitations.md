---
id: limitations
title: 현재 제한과 릴리스
sidebar_position: 91
---

# 지금 MingToon이 하지 않는 것

> 이 페이지는 설명입니다. 지금 설치하려면 [설치](/getting-started/installation)를 보세요.

## 한 줄 요약

MingToon은 개발 중인 Early Access 제품입니다. Atelier에서는 **MingToon 코어 (상업)**, **MingToon 코어 (무료 · 비상업)**, **MingToon URP 애드온 (상업)** 3개 패키지로 배포됩니다.

현재 버전은 Atelier Manager의 목록에서 확인하세요. 버전별 변경은 [패치노트](/changelog)에 있습니다.

이 문서의 기준 버전은 **0.1.18**입니다. 최신 변경은 [0.1.18 패치노트](/changelog/0.1.18)에서 확인하세요. VRChat 내 모든 월드의 룩이 동일하다는 보증이나 특정 기기에서의 프레임 수 보증은 포함하지 않습니다.

## 배포 전에 알아야 할 것

| 항목 | 현재 상태 |
|---|---|
| **Early Access** | 정식 출시 전까지 기능·화면·렌더 결과가 바뀌거나 추가·제거될 수 있습니다. 변경은 패치노트로 알립니다. [라이선스 안내](/legal/beta-license#early-access) |
| **별도 제품** | Face SDF Maker와 Mask Maker는 별도로 판매하는 제품이며 이 배포에 포함되지 않습니다. Ming Light Controller는 상업 라이선스에 무료로 포함됩니다 |
| **성능 수치** | PC 사양과 월드에 따라 결과가 다르므로 절대 GPU 시간을 약속하지 않습니다. Manager의 `현재 부하`는 추정치이며 실제 GPU 시간이 아닙니다 |
| **VRChat PC** | 주 대상입니다. 업로드 자동 최적화와 빌드 훅이 동작하며, 인게임 룩은 월드 조명에 따라 달라질 수 있습니다 |
| **VRChat Quest** | MingToon 셰이더를 직접 실행하지 않습니다 |
| **WARUDO** | WARUDO Mod SDK 0.15.2 보안 검증을 통과하며, `WARUDO로 빌드`·Mod Mate·SDK 빌드를 지원합니다 |
| **URP** | `MingToon URP 애드온`으로 Unity 2021.3 + URP 12.x를 지원합니다. URP 13 이상과 VRChat의 URP는 지원하지 않습니다 |
| **깊이 효과** | 호스트가 카메라 깊이를 줄 때만 보입니다 |
| **lilToon 변환** | 상호 운용 도구입니다. 다른 셰이더 결과를 그대로 복제하지 않습니다 |
| **VRC Light Volumes 3** | v3 네이티브 경로가 들어 있습니다. v3 월드의 그림자 장면이 모두 v2와 같게 보이는지는 확인하지 못했습니다 |
| **첫 변환 표시** | 비동기 셰이더 컴파일 중에는 청록색 플레이스홀더가 남을 수 있습니다. 컴파일이 끝난 뒤 확인하세요 |
| **아웃라인 스무딩** | 재질·슬롯 변환과 별개로, 적용 대상에 탄젠트 없는 메시가 하나라도 있으면 선택적 스무딩 단계가 실패하고 그 단계의 메시 변경을 되돌립니다. 원본 메시 데이터는 유지됩니다 |

→ [지원 환경](/platforms/compatibility) · [깊이 효과가 어디까지 보장되나](/platforms/vrchat#깊이-효과가-어디까지-보장되나)

## 설치와 업데이트

MingToon은 Unity용 Atelier Manager로만 설치하고 업데이트합니다. 순서는 [설치](/getting-started/installation)에 있습니다.

## 배포 전에 직접 확인할 것

여러분이 만든 결과물을 남에게 주기 전에 아래를 확인하세요.

1. Console에 C#·셰이더 오류가 0개입니다.
2. 실제 아바타의 전신과 얼굴을 각각 캡처해 봤습니다.
3. 대상 플랫폼 빌드가 성공합니다.
4. 대상 플랫폼에서 직접 봤습니다. VRChat이면 본인 화면·미러·Photo Camera를 각각 봅니다.

`StudioRaming > MingToon > Validate Project`가 환경 조건을 먼저 걸러 줍니다.

:::note[여기까지가 여러분 몫입니다]
셰이더 컴파일 회귀 테스트와 EditMode 테스트는 우리가 릴리스마다 돌립니다.
여러분이 확인할 것은 실제 아바타에서 보이는 결과입니다.
:::

## 라이선스

비상업 사용은 무료입니다. 수익화 방송·영상이나 판매에는 상업 라이선스가 필요합니다. 허용 범위는 한 곳에만 적어 둡니다.

→ [라이선스 안내](/legal/beta-license)

## 버그 제보

문제가 생겼을 때 필요한 정보와 수집 방법은 [문제 해결](/troubleshooting) 맨 아래를 확인하세요. [공식 Discord 서버](https://discord.gg/Zsj6pkWKKs)의 버그 제보 채널로 바로 보낼 수 있습니다.
