# 대화 지문 (daehwajimun)

AI를 어떻게 쓰는 사람인지 알려 주는 성격 테스트입니다. 클로드에게 "AI 성격 테스트 해 줘"라고 하면 시작합니다.

- 질문 21개 + 분야 1개 (약 3분), 0~5 점으로 답합니다.
- 결과: 32가지 유형 중 하나, 다섯 가지 축(자립/위임, 탐구/실행, 검증/신뢰, 감성/이성, 한결/물결), 잘 맞는 유형.
- 결과 끝의 링크를 누르면 daehwajimun.com에서 같은 결과를 캐릭터 그림·MBTI 비교와 함께 볼 수 있습니다.
- 영어로 물으면 영어 질문·영어 결과로 진행하고, 카드 링크도 영어 페이지(daehwajimun.com/en/test/)로 나옵니다.

## English

Ask in English (for example "AI personality test") and the whole test runs in English: 21 questions, the 32 type descriptions and an English character-card link. The English version shows no promotion of the developer's products (the paid report and the story game are Korean-only for now).

## 결과 안의 자사 상품 안내 (두 줄)

결과에는 만든 회사(이딩컴퍼니)의 자사 상품 안내가 두 줄 들어 있습니다. 하나는 유료 리포트, 하나는 무료 이야기 게임입니다.

### 1) 유료 정밀 리포트

- 위치: 무료 결과를 모두 보여 준 뒤, 맨 끝 "캐릭터 카드 보기" 링크 바로 아래.
- 문구: "6쪽짜리 정밀 리포트(유료)는 카드 화면에서 볼 수 있습니다."
- 정밀 리포트는 daehwajimun.com에서 파는 2,900원짜리 PDF입니다. 플러그인 안에서는 결제를 받지 않고, 안내도 결과당 한 번만 나옵니다.
### 2) 무료 이야기 게임 「잔향의 신대륙」
- 위치: 결과를 다 보여 준 뒤, 다시 하기·축 설명을 권하는 마지막 안내 문단 안.
- 문구: "이 유형이 주인공이 되는 무료 이야기 「잔향의 신대륙」 1화(15분)도 있어요 → https://daehwajimun.com/ep1/..."
- 같은 회사가 daehwajimun.com에서 운영하는 무료 웹 이야기입니다. 결제는 없고, 결과 코드만 주소에 붙여 주인공을 정합니다.

두 안내 모두 결과당 한 번만 나오고, 제휴(어필리에이트) 링크는 없습니다. 영어로 진행할 때는 두 안내 모두 나오지 않습니다.

The result contains two lines promoting the developer's own products, each shown once after the full free result: (1) a paid 6-page detailed report PDF (KRW 2,900, sold on daehwajimun.com), placed below the "character card" link; (2) a free web story game "잔향의 신대륙" Episode 1 on daehwajimun.com, offered in the closing paragraph. There are no affiliate links, and no payment happens inside the plugin.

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
- `skills/ai-personality-test/references/english.md` — 영어 진행 문구·질문·카드 링크
- `skills/ai-personality-test/references/types32.en.json` — 32가지 유형 영어 설명

## 문의

이딩컴퍼니 · goohw593@gmail.com · 010-2623-6907
