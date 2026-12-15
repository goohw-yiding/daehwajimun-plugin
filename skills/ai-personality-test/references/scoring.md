# 채점식 (손으로 계산할 때)

답(0~5)을 점수로 바꾼다: 0→0, 1→20, 2→40, 3→60, 4→80, 5→100.

질문 번호 → 이름:
1 polite · 2 patience · 3 candid · 4 command · 5 curiosity · 6 depth · 7 verify · 8 create · 9 delegate · 10 learn · 11 decide · 12 selfmade · 13 comfort · 14 humor · 15 thanks · 16 anger · 17 night · 18 immersion · 19 steady · 20 burst · 21 brevity

- D = (delegate + decide) / 2, S = (selfmade + learn) / 2 → 첫 글자: S ≥ D 이면 **S**, 아니면 **D**
- E = (depth + learn + curiosity) / 3, A = (command + brevity) / 2 → 둘째: E ≥ A 이면 **E**, 아니면 **A**
- 셋째: verify ≥ 50 이면 **V**, 아니면 **T**
- H = (candid + comfort + humor + thanks) / 4 → 넷째: H ≥ 50 이면 **H**, 아니면 **L**
- 리듬: steady ≥ burst 이면 **C**, 아니면 **W**

유형 코드 = 네 글자 + "-" + 리듬 (예: SEVL-C). `types32.json`에서 이름·설명을 찾는다.

축 비율(왼쪽 %): 자립 = round(100·S/(S+D)), 탐구 = round(100·E/(E+A)), 검증 = verify, 감성 = round(H), 한결 = round(100·steady/(steady+burst)). 분모가 0이면 50.

카드 링크: `https://daehwajimun.com/jimun/?a=<21자리>&g=<m|f>&src=claude` (+ `&f=<분야번호>`, `&m=<MBTI>` 있을 때만)
