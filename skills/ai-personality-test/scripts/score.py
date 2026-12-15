#!/usr/bin/env python3
"""대화 지문 AI 성격 테스트 채점기.

사용법:
  python3 score.py <21자리 답> [분야번호 0~11] [성별 m|f] [MBTI]
  예) python3 score.py 543210123454321012345 1 f ISTJ

답 21자리: 질문 1~21의 답을 차례로 0~5로 적은 것
  (0 전혀 아니다, 1 아니다, 2 약간 아니다, 3 약간 그렇다, 4 그렇다, 5 매우 그렇다)
결과를 JSON으로 출력한다. 계산식은 daehwajimun.com 사이트와 같다.
"""
import json
import os
import sys
from urllib.parse import urlencode

KEYS = ['polite', 'patience', 'candid', 'command', 'curiosity', 'depth', 'verify', 'create',
        'delegate', 'learn', 'decide', 'selfmade', 'comfort', 'humor', 'thanks', 'anger',
        'night', 'immersion', 'steady', 'burst', 'brevity']
VAL = [0, 20, 40, 60, 80, 100]
TOPICS = ['코딩', '장사·사업', '글쓰기', '공부', '외국어', '생활·요리', '예술·디자인',
          '관계 고민', '법·행정', '여행', '투자·경제', '취미']


def share(x, y):
    # 사이트(자바스크립트 Math.round)와 같게 반올림한다
    return int((100 * x / (x + y)) + 0.5) if (x + y) else 50


def main():
    if len(sys.argv) < 2:
        print(__doc__)
        sys.exit(1)
    a = sys.argv[1].strip()
    if len(a) != 21 or any(ch not in '012345' for ch in a):
        print(json.dumps({'error': '답은 0~5 숫자 21자리여야 합니다.', 'got': a}, ensure_ascii=False))
        sys.exit(2)
    f = sys.argv[2] if len(sys.argv) > 2 else ''
    g = sys.argv[3] if len(sys.argv) > 3 else 'm'
    m = (sys.argv[4] if len(sys.argv) > 4 else '').upper()
    f = f if f.isdigit() and 0 <= int(f) < len(TOPICS) else ''
    g = g if g in ('m', 'f') else 'm'
    m = m if len(m) == 4 and m[0] in 'EI' and m[1] in 'NS' and m[2] in 'FT' and m[3] in 'JP' else ''

    s = {k: VAL[int(ch)] for k, ch in zip(KEYS, a)}
    brevity = s.pop('brevity')
    D = (s['delegate'] + s['decide']) / 2
    S = (s['selfmade'] + s['learn']) / 2
    E = (s['depth'] + s['learn'] + s['curiosity']) / 3
    A = (s['command'] + brevity) / 2
    H = (s['candid'] + s['comfort'] + s['humor'] + s['thanks']) / 4
    code = ('S' if S >= D else 'D') + ('E' if E >= A else 'A') + ('V' if s['verify'] >= 50 else 'T') + ('H' if H >= 50 else 'L')
    rhythm = 'C' if s['steady'] >= s['burst'] else 'W'
    code5 = code + '-' + rhythm

    here = os.path.dirname(os.path.abspath(__file__))
    with open(os.path.join(here, '..', 'references', 'types32.json'), encoding='utf-8') as fp:
        types = json.load(fp)
    t = types[code5]
    m_t = types.get(t.get('match', ''), {})

    axes = [
        {'left': '자립(S)', 'right': '위임(D)', 'left_pct': share(S, D)},
        {'left': '탐구(E)', 'right': '실행(A)', 'left_pct': share(E, A)},
        {'left': '검증(V)', 'right': '신뢰(T)', 'left_pct': s['verify']},
        {'left': '감성(H)', 'right': '이성(L)', 'left_pct': int(H + 0.5)},
        {'left': '한결(C)', 'right': '물결(W)', 'left_pct': share(s['steady'], s['burst'])},
    ]
    q = {'a': a, 'g': g, 'src': 'claude'}
    if f != '':
        q['f'] = f
    if m:
        q['m'] = m
    out = {
        'code5': code5,
        'name': t['name'],
        'tag': t['tag'],
        'how': t['how'],
        'strong': t['strong'],
        'care': t['care'],
        'match': {'code5': t.get('match'), 'name': m_t.get('name')},
        'field': TOPICS[int(f)] if f != '' else '여러 분야',
        'axes': axes,
        'card_url': 'https://daehwajimun.com/jimun/?' + urlencode(q),
    }
    print(json.dumps(out, ensure_ascii=False, indent=1))


if __name__ == '__main__':
    main()
