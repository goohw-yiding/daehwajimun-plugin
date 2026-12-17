# 대화 지문 (daehwajimun)

AI를 어떻게 쓰는 사람인지 알려 주는 성격 테스트입니다. 클로드에게 "AI 성격 테스트 해 줘"라고 하면 시작합니다.

- 질문 21개 + 분야 1개 (약 3분), 0~5 점으로 답합니다.
- 결과: 32가지 유형 중 하나, 다섯 가지 축(자립/위임, 탐구/실행, 검증/신뢰, 감성/이성, 한결/물결), 잘 맞는 유형.
- 결과 끝의 링크를 누르면 daehwajimun.com에서 같은 결과를 캐릭터 그림·MBTI 비교와 함께 볼 수 있습니다.

## 결과 안의 자사 유료 상품 안내

결과에는 만든 회사(이딩컴퍼니)의 유료 상품 안내가 한 줄 들어 있습니다.

- 위치: 무료 결과를 모두 보여 준 뒤, 맨 끝 "캐릭터 카드 보기" 링크 바로 아래.
- 문구: "6쪽짜리 정밀 리포트(유료)는 카드 화면에서 볼 수 있습니다."
- 정밀 리포트는 daehwajimun.com에서 파는 2,900원짜리 PDF입니다. 플러그인 안에서는 결제를 받지 않고, 안내도 결과당 한 번만 나옵니다.
- 제휴(어필리에이트) 링크는 없습니다.

The result includes one line promoting the developer's own paid product (a 6-page detailed report PDF, KRW 2,900, sold on daehwajimun.com). It appears once, after the full free result, below the "character card" link. There are no affiliate links, and no payment happens inside the plugin.

## 설치

Claude Code에서:

```
/plugin install daehwajimun --marketplace goohw-yiding/daehwajimun-plugin
```

또는 마켓플레이스를 먼저 추가한 뒤 설치합니다.

```
/plugin marketplace add goohw-yiding/daehwajimun-plugin
/plugin install daehwajimun@daehwajimun
```

## 개인정보

- 이 플러그인은 테스트 안에서 직접 답한 숫자만 씁니다. 클로드의 기억, 지난 대화, 파일, 연결된 앱은 읽지 않습니다.
- 플러그인은 답과 결과를 어디에도 저장하거나 보내지 않습니다.
- 결과 끝의 "캐릭터 카드 보기" 링크에는 21개 답 숫자, 고른 분야, 캐릭터(남/여), MBTI(알려 준 경우)가 들어 있습니다. 사용자가 링크를 누를 때만 이 값이 daehwajimun.com으로 전달됩니다.
- daehwajimun.com은 결과를 사용자 브라우저 안에서 계산합니다. 서버에는 무작위 방문 번호와 거쳐 간 단계 이름, 나온 유형 코드만 익명 방문 통계로 1년간 남습니다. 이름·연락처는 받지 않습니다.
- 사이트 개인정보 처리방침: https://daehwajimun.com/privacy/

## 구성

- `skills/ai-personality-test/SKILL.md` — 질문 진행과 결과 보여 주기
- `skills/ai-personality-test/references/types32.json` — 32가지 유형 설명
- `skills/ai-personality-test/references/scoring.md` — 채점식 (사이트와 같은 계산식)

## 문의

이딩컴퍼니 · goohw593@gmail.com · 010-2623-6907
