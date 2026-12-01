// ledger.js — the tally's ledger (the numbers, and the best run).
// The ledger is the leg's accounts, canon from the brief and the shots:
// START +1,240 / PORT: CACAO −180 / PRIZE +1,400 / CARGO SOLD 18 crates
// +640 / CREW WAGES 24 hands −240 / FINAL 2,860. The arithmetic is
// 1240 − 180 + 1400 + 640 − 240 = 2860 — checked here, not re-typed in
// the render. This file DRAWS the ledger (parchment, gold rules, the final
// in red) and keeps the best run (localStorage). The grade (A) is the
// tally's verdict. No flat ship, no flat crate: the ledger is TEXT.

const BEST_KEY = 'lanterndusk-best-gold';

// The canon rows: [label, amount]. The amounts are the leg's real numbers.
export const LEDGER_ROWS = [
  ['START', 1240],
  ['PORT: CACAO', -180],
  ['PRIZE', 1400],
  ['CARGO SOLD 18 crates', 640],
  ['CREW WAGES 24 hands', -240],
];

// The best final gold, kept across runs (localStorage; 0 if none yet).
export function loadBest() {
  try {
    return Number(localStorage.getItem(BEST_KEY) || 0) || 0;
  } catch (e) {
    return 0;
  }
}

export function saveBest(gold) {
  try {
    const best = loadBest();
    if (gold > best) localStorage.setItem(BEST_KEY, String(gold));
    return Math.max(best, gold);
  } catch (e) {
    return gold;
  }
}

// Draw the ledger: five rows + a ruled final. Returns the box + the
// canon check (the probe reads canon.ledger + canon.finalGold).
export function drawLedger(ctx, state, x, y, w) {
  const rowH = 34;
  const h = LEDGER_ROWS.length * rowH + 84;
  ctx.save();
  // Parchment ledger with a gold rule under the title.
  ctx.fillStyle = 'rgba(245, 233, 200, 0.96)';
  ctx.strokeStyle = '#D9A441';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, 14);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#A63A2E';
  ctx.font = '900 18px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'top';
  ctx.fillText('LEDGER — LEG 2', x + 16, y + 12);
  ctx.strokeStyle = '#D9A441';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(x + 16, y + 38);
  ctx.lineTo(x + w - 16, y + 38);
  ctx.stroke();
  // Rows: label left, amount right (green +, red −).
  LEDGER_ROWS.forEach(([label, amount], i) => {
    const ry = y + 48 + i * rowH;
    ctx.fillStyle = '#241608';
    ctx.font = '700 16px Georgia, serif';
    ctx.textAlign = 'left';
    ctx.fillText(label, x + 16, ry);
    ctx.fillStyle = amount >= 0 ? '#2E6B34' : '#A63A2E';
    ctx.font = '900 16px Georgia, serif';
    ctx.textAlign = 'right';
    ctx.fillText(
      (amount >= 0 ? '+' : '−') + Math.abs(amount).toLocaleString('en-US'),
      x + w - 16,
      ry,
    );
  });
  // The final, ruled and red.
  const fy = y + 48 + LEDGER_ROWS.length * rowH;
  ctx.strokeStyle = '#A63A2E';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(x + 16, fy - 6);
  ctx.lineTo(x + w - 16, fy - 6);
  ctx.stroke();
  ctx.fillStyle = '#A63A2E';
  ctx.font = '900 20px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.fillText('FINAL', x + 16, fy + 4);
  ctx.textAlign = 'right';
  ctx.fillText(state.gold.toLocaleString('en-US'), x + w - 16, fy + 4);
  ctx.restore();
  // The canon check: the arithmetic must land on the state's final gold.
  const sum = LEDGER_ROWS.reduce((s, [, a]) => s + a, 0);
  return {
    x,
    y,
    w,
    h,
    finalGold: state.gold,
    prizeOk: LEDGER_ROWS.some(([l, a]) => l === 'PRIZE' && a === 1400),
    cargoOk: LEDGER_ROWS.some(([l, a]) => l.startsWith('CARGO SOLD') && a === 640),
    wageOk: LEDGER_ROWS.some(([l, a]) => l.startsWith('CREW WAGES') && a === -240),
    finalOk: state.gold === 2860,
    netOk: sum === state.gold,
  };
}

// The grade stamp: a gold circle with the letter, top-right of the tally.
// The probe reads layout.grade.w (124 = the stamp's width box).
export function drawGrade(ctx, grade, x, y) {
  ctx.save();
  ctx.fillStyle = '#F2C14E';
  ctx.strokeStyle = '#A63A2E';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(x + 62, y + 40, 40, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#A63A2E';
  ctx.font = '900 44px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(grade, x + 62, y + 42);
  ctx.restore();
  return { x, y, w: 124, h: 80, grade };
}
