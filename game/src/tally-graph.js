// tally-graph.js — the gold graph on the tally: one line through the four
// gold readings of the leg, SAIL 1,240, PORT 1,060, BATTLE 2,460, TALLY
// 2,860. The dip at the port is the cacao buy; the climb after it is the
// prize and the cargo sale.

import { COLORS, FONTS, drawText } from './theme.js';

export const GOLD_POINTS = [
  { label: 'SAIL', gold: 1240 },
  { label: 'PORT', gold: 1060 },
  { label: 'BATTLE', gold: 2460 },
  { label: 'TALLY', gold: 2860 },
];

/** The gold line graph, drawn inside (x, y, w, h) with a title. */
export function drawGoldGraph(ctx, x, y, w, h, title = 'GOLD — THE LEG') {
  const padL = 46;
  const padR = 16;
  const padT = 30;
  const padB = 28;
  const min = 900;
  const max = 3000;
  const px = (i) => x + padL + ((w - padL - padR) * i) / (GOLD_POINTS.length - 1);
  const py = (g) => y + padT + ((h - padT - padB) * (max - g)) / (max - min);
  ctx.save();
  drawText(ctx, title, x + 12, y + 20, {
    font: `bold 15px ${FONTS.body}`,
    color: COLORS.red,
  });
  // Gridlines at 1,000 / 2,000 / 3,000.
  ctx.strokeStyle = 'rgba(42, 31, 20, 0.14)';
  ctx.lineWidth = 1;
  for (const g of [1000, 2000, 3000]) {
    ctx.beginPath();
    ctx.moveTo(x + padL, py(g));
    ctx.lineTo(x + w - padR, py(g));
    ctx.stroke();
  }
  // The gold line.
  ctx.strokeStyle = COLORS.goldDeep;
  ctx.lineWidth = 3;
  ctx.lineJoin = 'round';
  ctx.beginPath();
  GOLD_POINTS.forEach((p, i) => {
    if (i === 0) ctx.moveTo(px(i), py(p.gold));
    else ctx.lineTo(px(i), py(p.gold));
  });
  ctx.stroke();
  // Points, values and leg labels.
  GOLD_POINTS.forEach((p, i) => {
    ctx.beginPath();
    ctx.arc(px(i), py(p.gold), 6, 0, Math.PI * 2);
    ctx.fillStyle = COLORS.red;
    ctx.fill();
    ctx.beginPath();
    ctx.arc(px(i), py(p.gold), 6, 0, Math.PI * 2);
    ctx.lineWidth = 2;
    ctx.strokeStyle = COLORS.parchment;
    ctx.stroke();
    drawText(ctx, p.gold.toLocaleString('en-US'), px(i), py(p.gold) - 12, {
      font: `bold 13px ${FONTS.body}`,
      color: COLORS.ink,
      align: 'center',
    });
    drawText(ctx, p.label, px(i), y + h - 8, {
      font: `bold 12px ${FONTS.body}`,
      color: COLORS.inkSoft,
      align: i === 0 ? 'left' : i === GOLD_POINTS.length - 1 ? 'right' : 'center',
    });
  });
  ctx.restore();
}
