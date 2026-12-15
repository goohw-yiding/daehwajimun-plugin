# 대화 지문 (daehwajimun)

AI를 어떻게 쓰는 사람인지 알려 주는 성격 테스트입니다. 클로드에게 "AI 성격 테스트 해 줘"라고 하면 시작합니다.

- 질문 21개 + 분야 1개 (약 3분), 0~5 점으로 답합니다.
- 결과: 32가지 유형 중 하나, 다섯 가지 축(자립/위임, 탐구/실행, 검증/신뢰, 감성/이성, 한결/물결), 잘 맞는 유형.
- 결과 끝의 링크를 누르면 daehwajimun.com에서 같은 결과를 캐릭터 그림·MBTI 비교와 함께 볼 수 있습니다.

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
- 답과 결과를 어디에도 저장하지 않습니다. 결과 카드 링크에는 21개 답 숫자가 들어 있으며, 누르면 그 숫자가 daehwajimun.com으로 전달됩니다.
- 사이트 개인정보 처리방침: https://daehwajimun.com/privacy/

## 구성

- `skills/ai-personality-test/SKILL.md` — 질문 진행과 결과 보여 주기
- `skills/ai-personality-test/scripts/score.py` — 채점기 (사이트와 같은 계산식, 파이썬 표준 라이브러리만 사용)
- `skills/ai-personality-test/references/types32.json` — 32가지 유형 설명
- `skills/ai-personality-test/references/scoring.md` — 손 계산용 채점식

## 문의

이딩컴퍼니 · goohw593@gmail.com · 010-2623-6907
