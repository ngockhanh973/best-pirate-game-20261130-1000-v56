// Captain decisions are utility-scored, not scripted: every option is
// scored 0..1 on the same considerations, and the best wins. A zero vetoes.
import { CANON } from './state.js';

export const BUY_OPTIONS = [
  {
    id: 'CACAO', key: '1', gain: '+12 crates', cost: 180,
    lines: ['HEEL 14° → 20°', 'SPEED 9.2 → 7.8 kn', 'GOLD → 1,060'],
  },
  {
    id: 'POWDER', key: '2', gain: '+8 kegs', cost: 140,
    lines: ['RELOAD 3.6s → 1.6s', 'HEEL 14° → 17°', 'AMMO FOR 8 VOLLEYS'],
  },
  {
    id: 'CREW', key: '3', gain: '+6 hands', cost: 200,
    lines: ['RELOAD 3.6s → 2.6s', 'SPEED 9.2 → 9.8 kn', 'WAGES +60g A VOYAGE'],
  },
];

function curve01(v, lo, hi) {
  return Math.max(0, Math.min(1, (v - lo) / (hi - lo)));
}

export function scoreBuy(option, state) {
  const afford = curve01(state.gold - option.cost, 0, 600);
  const need = option.id === 'CACAO' ? curve01(24 - state.cacao, 0, 24)
    : option.id === 'POWDER' ? curve01(10 - state.powder, 0, 10)
    : curve01(30 - state.crew, 0, 30);
  const storm = state.windKt >= 14 ? 0.9 : 0.5;
  const score = afford * 0.5 + need * 0.35 + storm * 0.15;
  return { id: option.id, score: Math.round(score * 100) / 100, afford, need };
}

export function bestBuy(state) {
  const scored = BUY_OPTIONS.map((o) => scoreBuy(o, state));
  scored.sort((a, b) => b.score - a.score);
  return scored[0];
}

export function shouldDump(state) {
  // Dump when heel is wide and the sloop is inside gun range.
  const heelScore = curve01(state.heel, 12, 22);
  const rangeScore = curve01(6.5 - state.enemyNm, 0, 5);
  return { dump: heelScore > 0.6 && rangeScore > 0.4, heelScore, rangeScore };
}

export { CANON };
