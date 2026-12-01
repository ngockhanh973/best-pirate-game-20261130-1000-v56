// TIDEWRAKE shot 4 — tally. The debrief: the ledger adds to 2,860, the gold
// chart climbs from the port dip to the prize, grade A, a new best, and three
// voyages to pick from next.

import { CREAM, INK, INK_SOFT, RED, GREEN, GOLD, NAVY, panel, darkPanel, pill, text, textL } from './theme.js';
import { drawChart } from './chart.js';
import { drawTopBar, drawBottomBar, drawHeadline } from './hud.js';
import { ledger } from './state.js';

const GOLD_POINTS = [
  { label: 'SAIL', v: 1240 },
  { label: 'PORT', v: 1060 },
  { label: 'BATTLE', v: 2460 },
  { label: 'TALLY', v: 2860 },
];

/** The ledger: five lines that add to the final, and the final itself. */
function drawLedger(ctx, layout, x, y, w, h) {
  const p = panel(ctx, x, y, w, h, 12);
  textL(ctx, 'LEDGER — LEG 2', x + 20, y + 28, 'bold 20px Georgia, serif', RED);
  const rows = [
    ['START', '+1,240', GREEN],
    ['PORT: CACAO', '−180', RED],
    ['PRIZE', '+1,400', GREEN],
    ['CARGO SOLD 18 crates', '+640', GREEN],
    ['CREW WAGES 24 hands', '−240', RED],
  ];
  rows.forEach((r, i) => {
    const ry = y + 62 + i * 30;
    textL(ctx, r[0], x + 20, ry, 'bold 17px Georgia, serif', INK);
    text(ctx, r[1], x + w - 20, ry, 'bold 17px Georgia, serif', r[2]);
  });
  ctx.beginPath();
  ctx.moveTo(x + 20, y + 212);
  ctx.lineTo(x + w - 20, y + 212);
  ctx.lineWidth = 2;
  ctx.strokeStyle = INK;
  ctx.stroke();
  textL(ctx, 'FINAL', x + 20, y + 238, 'bold 21px Georgia, serif', RED);
  text(ctx, '2,860', x + w - 20, y + 238, 'bold 21px Georgia, serif', RED);
  layout.ledger = { ...p, ...ledger() };
  return p;
}

/** The gold chart: the leg as a line, dipping at the port, climbing to the prize. */
function drawGoldChart(ctx, layout, x, y, w, h) {
  const p = panel(ctx, x, y, w, h, 12);
  textL(ctx, 'GOLD — THE LEG', x + 20, y + 28, 'bold 20px Georgia, serif', RED);
  const min = 900;
  const max = 3000;
  const px = (i) => x + 50 + (i * (w - 100)) / 3;
  const py = (v) => y + h - 40 - ((v - min) / (max - min)) * (h - 90);
  ctx.save();
  ctx.strokeStyle = GOLD;
  ctx.lineWidth = 4;
  ctx.beginPath();
  GOLD_POINTS.forEach((pt, i) => {
    if (i === 0) ctx.moveTo(px(i), py(pt.v));
    else ctx.lineTo(px(i), py(pt.v));
  });
  ctx.stroke();
  ctx.restore();
  GOLD_POINTS.forEach((pt, i) => {
    ctx.beginPath();
    ctx.arc(px(i), py(pt.v), 7, 0, Math.PI * 2);
    ctx.fillStyle = RED;
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = CREAM;
    ctx.stroke();
    text(ctx, pt.v.toLocaleString('en-US'), px(i), py(pt.v) - 20, 'bold 16px Georgia, serif', INK);
    text(ctx, pt.label, px(i), y + h - 18, 'bold 14px Georgia, serif', INK_SOFT);
  });
  layout.goldChart = p;
  return p;
}

export function renderTally(ctx, game) {
  const { state, layout, images } = game;
  const L = layout;
  L.shot = 4;
  if (images.tally) ctx.drawImage(images.tally, 0, 0, 1280, 800);
  drawHeadline(ctx, L, 'LEG 2 TALLIED', 'GOLD 2,860 · GRADE A · 1 PRIZE · 1 SLOOP SUNK · ☆ NEW BEST', 88, 170);
  // Grade A, big and red.
  ctx.beginPath();
  ctx.arc(1150, 170, 52, 0, Math.PI * 2);
  ctx.fillStyle = RED;
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = GOLD;
  ctx.stroke();
  text(ctx, 'A', 1150, 172, 'bold 64px Georgia, serif', CREAM);
  L.grade = { x: 1098, y: 118, w: 104, h: 104, text: 'A' };
  drawLedger(ctx, L, 40, 270, 340, 260);
  drawChart(ctx, L, 400, 270, 400, 260);
  drawGoldChart(ctx, L, 820, 270, 420, 260);
  pill(ctx, 140, 544, 700, 40, NAVY, '✓ REACH GULLREST · ✓ DUMP CARGO · ✓ SINK THE SLOOP', 'bold 18px Georgia, serif', CREAM, GOLD);
  pill(ctx, 860, 544, 280, 40, GOLD, 'READ 3/3 ✓ ALL RIGHT', 'bold 18px Georgia, serif', INK, '#7d5c0a');
  text(ctx, 'NEXT VOYAGE — PICK 1 OF 3', 640, 604, 'bold 22px Georgia, serif', GOLD);
  const voyages = [
    { n: '1 · SAIL NORTH', d: 'ICE & IVORY' },
    { n: '2 · SAIL EAST', d: 'SPICE & STORM' },
    { n: '3 · SAIL SOUTH', d: 'WRECK & GOLD' },
  ];
  voyages.forEach((v, i) => {
    const x = 140 + i * 350;
    panel(ctx, x, 618, 300, 82, 10);
    text(ctx, v.n, x + 150, 646, 'bold 19px Georgia, serif', INK);
    text(ctx, v.d, x + 150, 674, '15px Georgia, serif', INK_SOFT);
  });
  L.nextVoyage = { count: 3 };
  pill(ctx, 440, 710, 400, 38, GOLD, 'BEST LEG 2,860 · SAIL LEG 3 → [Enter]', 'bold 18px Georgia, serif', INK, '#7d5c0a');
  drawTopBar(ctx, L, state);
  drawBottomBar(ctx, L, state);
  L.camera = { x: 640, y: 400 };
}
