// Heroes 65–66 (v2.4): a 6★ nature assassin and a 5★ holy bruiser — the two gaps in the roster
// (nature had no 6★, holy had a single 5★).
export const FIFTH_HEROES = [
  {
    id: 'raena', name: '라에나', title: '숲의 송곳니', role: 'assassin', hp: 340, speed: 7.3, diff: 3,
    color: '#7be06a', quote: '숲은 조용히 기다린다. 나도 그렇다.', model: 'thornpanther',
    ai: { range: 2.6, style: 'melee' },
    abilities: {
      lmb: { name: '가시 발톱', desc: '빠른 3연타 할퀴기. 세 번째는 더 깊게 벤다.', kind: 'melee', cd: 0.42, range: 2.9, arc: 85, dmg: 40, combo: 1.6, icon: 'claw' },
      q: { name: '덩굴 도약', desc: '조준 방향으로 덮쳐 내려앉으며 주변 적을 0.8초 동안 덩굴로 묶는다.', kind: 'leap', cd: 8, fwd: 13, up: 5, land: { r: 3, dmg: 56, st: { root: [0.8] } }, icon: 'leap', ai: { use: 'gap', min: 4, max: 13 } },
      e: { name: '이끼 위장', desc: '2.5초 동안 숲에 녹아 보이지 않고 빨라진다. 다음 발톱 공격은 피해 60% 증가.', kind: 'buff', target: 'self', cd: 11, st: { invis: [2.5], haste: [2.5, 0.35], empower: [4, 0.6] }, icon: 'smoke', ai: { use: 'gap', min: 5, max: 16 } },
      x: { name: '짐승의 시간', desc: '6초 동안 가시 표범이 된다. 빨라지고, 받는 피해가 20% 줄며, 발톱 대신 덮쳐 무는 공격을 한다.', kind: 'buff', target: 'self',
        form: { dur: 6, st: { haste: [6, 0.25], dr: [6, 0.2] }, heal: 60,
          lmb: { name: '포식', desc: '앞으로 덮쳐 물어뜯는다.', kind: 'melee', cd: 0.55, range: 3.4, arc: 100, dmg: 68, icon: 'claw' } },
        icon: 'wolf', ai: { use: 'engage', max: 10 } },
    },
  },
  {
    id: 'hadel', name: '하델', title: '열세 번째 종지기', role: 'bruiser', hp: 500, speed: 6.2, diff: 1,
    color: '#ffd27a', quote: '종은 몇 번 치든 상관없어. 들을 사람이 있으면 돼.', model: 'bellmonk',
    ai: { range: 3.2, style: 'melee' },
    abilities: {
      lmb: { name: '종망치', desc: '청동 종을 매단 망치로 넓게 후려친다.', kind: 'melee', cd: 0.9, range: 3.3, arc: 100, dmg: 60, icon: 'hammer' },
      q: { name: '울림', desc: '종을 크게 울려 주변 적을 0.6초 동안 기절시킨다.', kind: 'aoe', at: 'self', cd: 9, r: 5, dmg: 42, st: { stun: [0.6] }, look: 'holy', icon: 'quake', ai: { use: 'self', max: 4.5 } },
      e: { name: '수도자의 서약', desc: '3초 동안 보호막 110을 두르고 받는 피해가 20% 줄어든다.', kind: 'buff', target: 'self', cd: 12, shield: 110, st: { dr: [3, 0.2] }, icon: 'shield', ai: { use: 'defend' } },
      x: { name: '열세 번째 종', desc: '1초 뒤 조준 지점에 거대한 종이 떨어져 적을 1초 동안 기절시키고, 4초 동안 그 자리의 아군을 치유한다.', kind: 'zone', at: 'aim', range: 26, r: 6, delay: 1, dur: 4,
        burst: { dmg: 110, st: { stun: [1] } }, hps: 24, look: 'holyhammer', icon: 'halo', ai: { use: 'aim', max: 24 } },
    },
  },
];
export const FIFTH_RARITY = { raena: 6, hadel: 5 };
export const FIFTH_EL = { raena: 'nature', hadel: 'holy' };
