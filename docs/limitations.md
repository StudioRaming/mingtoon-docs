---
id: limitations
title: 현재 제한과 릴리스
sidebar_position: 91
---

# 지금 MingToon이 하지 않는 것

> 이 페이지는 설명입니다. 지금 설치하려면 [설치](/getting-started/installation)를 보세요.

## 한 줄 요약

MingToon은 개발 중인 Early Access 제품입니다. 지금 배포되는 것은 Built-in 파이프라인(BRP) 코어와, 상업 라이선스 보유자에게 먼저 제공되는 URP 애드온(사전 릴리즈)입니다.

현재 버전은 Atelier Manager의 목록에서 확인하세요. 버전별 변경은 [패치노트](/changelog)에 있습니다.

이 문서의 기준 버전은 0.1.16-hotfix.10입니다. 누적 변경은 [0.1.16-hotfix.10 패치노트](/changelog/0.1.16-hotfix.10#v0116hotfix10)에서 확인하세요. VRChat 내 모든 월드의 룩이 동일하다는 보증이나 GPU 성능 수치 검증은 포함하지 않습니다.

## 배포 전에 알아야 할 것

| 항목 | 현재 상태 |
|---|---|
| **Early Access** | 정식 출시 전까지 기능·화면·렌더 결과가 바뀌거나 추가·제거될 수 있습니다. 변경은 패치노트로 알립니다. [라이선스 안내](/legal/beta-license#early-access) |
| **별도 제품** | Face SDF Maker와 Mask Maker는 별도로 판매하는 제품이며 이 배포에 포함되지 않습니다. Ming Light Controller는 상업 라이선스에 무료로 포함됩니다 |
| **성능 수치** | 검증된 GPU ms·SetPass 개선 수치가 없습니다. 성능 주장을 하지 않습니다. Manager의 `현재 부하`는 추정치이며 GPU 시간이 아닙니다. GPU 시간을 재는 기능은 이 버전에서는 제공하지 않습니다 |
| **VRChat PC** | 주 대상입니다. 수동 검증이며 출시 인증은 끝나지 않았습니다 |
| **VRChat Quest** | MingToon 셰이더를 직접 실행하지 않습니다 |
| **WARUDO** | `WARUDO로 빌드`로 캐릭터·소품 모드를 만들 수 있습니다. 현재 릴리스의 런타임 표시 검증은 별도입니다 |
| **URP** | URP 애드온은 상업 라이선스 보유자에게 사전 릴리즈로 먼저 제공됩니다. 지원 범위는 Unity 2021.3 + URP 12.x입니다. URP 13 이상과 VRChat의 URP는 지원하지 않습니다 |
| **깊이 효과** | 호스트가 카메라 깊이를 줄 때만 보입니다 |
| **lilToon 변환** | 상호 운용 도구입니다. 다른 셰이더 결과를 그대로 복제하지 않습니다 |
| **VRC Light Volumes 3** | v3 네이티브 경로가 들어 있습니다. v3 월드의 그림자 장면이 모두 v2와 같게 보이는지는 확인하지 못했습니다 |
| **Light Volume 캐스트 그림자** | v2·v3 월드에서 이전 버전과 다르게 보일 수 있습니다 |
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

버그 제보는 [공식 Discord 서버](https://discord.gg/Zsj6pkWKKs)의 버그 제보 채널을 이용해 주세요.

아래를 포함하면 재현이 빨라집니다.

1. Unity 버전과 대상 플랫폼 (VRChat PC / WARUDO / 일반 Unity)
2. 렌더 파이프라인 (BRP / URP 12.x)
3. MingToon 버전 (Manager에 표시된 전체 버전 표기)
4. Console 로그 전문
5. 재현 순서

증상부터 찾아보려면 [문제 해결](/troubleshooting)로 가세요.
