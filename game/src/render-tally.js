// TIDEWRAKE v59 — render-tally: shot 4, the debrief. LEG 2 TALLIED: the
// ledger adds to 2,860, the gold graph climbs sail → port → battle →
// tally, grade A, NEW BEST — and then the guide: what the leg proved
// (checklist) and where to sail next (three voyages to pick from).
//
// v59 changes vs v58: the dead sea between the three panels and the
// SAIL LEG 3 button becomes a goals checklist and three next-voyage
// cards, so the debrief both tallies the leg and points at the next one.

import { C, F, panel, darkPill, goldPill, text, textStroke } from './theme.js';
import { drawBreadth, drawBottomBar, drawControls } from './hud.js';
import { drawChart } from './chart.js';
import { LEDGER, FINAL_GOLD, NEXT_VOYAGES } from './state.js';

export function renderTally(ctx, game) {
  const s = game.state;
  const L = game.layout;
  ctx.drawImage(game.images.tally, 0, 0, 1280, 800);

  drawBreadth(ctx, s);

  textStroke(ctx, 'LEG 2 TALLIED', 40, 178, F.headlineHuge, C.white, 'left');
  textStroke(ctx, 'GOLD 2,860 · GRADE A · 1 PRIZE · 1 SLOOP SUNK', 40, 214, F.subhead, C.goldPale, 'left');
  L.headline = 'LEG 2 TALLIED';
  L.headlinePx = 108;

  // Grade A: gold ring, cream face, big A. 124px across (probe checks it).
  ctx.save();
  ctx.beginPath();
  ctx.arc(1196, 158, 62, 0, Math.PI * 2);
  ctx.fillStyle = C.cream;
  ctx.fill();
  ctx.lineWidth = 5;
  ctx.strokeStyle = C.red;
  ctx.stroke();
  ctx.restore();
  text(ctx, 'A', 1196, 182, "bold 84px Georgia, 'DejaVu Serif', serif", C.gold, 'center');
  L.grade = { x: 1134, y: 96, w: 124, h: 124 };

  // Three panels: ledger | chart | gold graph.
  drawLedger(ctx, 30, 268, 350, 242);
  drawChart(ctx, 410, 268, 400, 242, 'CHART — 6 PORTS · F6 · 2 OF 12');
  L.chart = { x: 410, y: 268, w: 400, h: 242 };
  drawGoldGraph(ctx, 840, 268, 400, 242);

  // Checklist: what this leg proved, ticked.
  darkPill(ctx, 340, 524, 600, 32, 0.62);
  text(ctx, '✓ REACH GULLREST  ·  ✓ DUMP CARGO  ·  ✓ SINK THE SLOOP', 640, 546, F.smallBold, C.white, 'center');
  L.checklist = { x: 340, y: 524, w: 600, h: 32 };

  // Next voyage: three cards to pick from. Title stroked gold — bare
  // dark text on the dark sea was unreadable.
  textStroke(ctx, 'NEXT VOYAGE — PICK 1 OF 3', 640, 584, F.bodyBig, C.goldPale, 'center');
  L.nextCards = [];
  const xs = [200, 520, 840];
  for (let i = 0; i < 3; i++) {
    const v = NEXT_VOYAGES[i];
    panel(ctx, xs[i], 596, 240, 64, 10);
    text(ctx, `${v.key} · ${v.dir}`, xs[i] + 120, 622, F.bodyBold, C.ink, 'center');
    text(ctx, v.cargo, xs[i] + 120, 646, F.body, C.inkSoft, 'center');
    L.nextCards.push({ x: xs[i], y: 596, w: 240, h: 64 });
  }

  // Sail on.
  goldPill(ctx, 470, 676, 340, 46);
  text(ctx, 'BEST LEG 2,860 · SAIL LEG 3 →  [Enter]', 640, 706, F.bodyBig, C.ink, 'center');
  L.sailLeg3 = { x: 470, y: 676, w: 340, h: 46 };

  drawControls(ctx, 728);
  L.bottomBar = drawBottomBar(ctx, s);
}

// Ledger: the five lines, then the final. Signs coloured: gains green,
// costs red, final gold.
function drawLedger(ctx, x, y, w, h) {
  panel(ctx, x, y, w, h, 12);
  text(ctx, 'LEDGER — LEG 2', x + 16, y + 26, F.titleRed, C.red, 'left');
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(x + 16, y + 36);
  ctx.lineTo(x + w - 16, y + 36);
  ctx.lineWidth = 1;
  ctx.strokeStyle = C.creamDark;
  ctx.stroke();
  ctx.restore();
  let yy = y + 62;
  for (const row of LEDGER) {
    const sign = row.value >= 0 ? '+' : '−';
    const num = Math.abs(row.value).toLocaleString('en-US');
    const color = row.value >= 0 ? '#2a6b2a' : C.red;
    text(ctx, row.label, x + 16, yy, F.bodyBold, C.ink, 'left');
    text(ctx, `${sign}${num}`, x + w - 16, yy, F.bodyBold, color, 'right');
    yy += 28;
  }
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(x + 16, yy - 8);
  ctx.lineTo(x + w - 16, yy - 8);
  ctx.lineWidth = 1.5;
  ctx.strokeStyle = C.red;
  ctx.stroke();
  ctx.restore();
  text(ctx, 'FINAL', x + 16, yy + 18, F.bodyBig, C.red, 'left');
  text(ctx, FINAL_GOLD.toLocaleString('en-US'), x + w - 16, yy + 18, F.bodyBig, C.red, 'right');
}

// Gold graph: the leg's gold at SAIL / PORT / BATTLE / TALLY.
function drawGoldGraph(ctx, x, y, w, h) {
  panel(ctx, x, y, w, h, 12);
  text(ctx, 'GOLD — THE LEG', x + 16, y + 26, F.titleRed, C.red, 'left');
  const pts = [
    { label: 'SAIL', gold: 1240 },
    { label: 'PORT', gold: 1060 },
    { label: 'BATTLE', gold: 2460 },
    { label: 'TALLY', gold: 2860 },
  ];
  const plotX = x + 36;
  const plotW = w - 72;
  const plotTop = y + 52;
  const plotBot = y + h - 44;
  const min = 900;
  const max = 3000;
  const px = (i) => plotX + (plotW * i) / (pts.length - 1);
  const py = (g) => plotBot - ((g - min) / (max - min)) * (plotBot - plotTop);
  // Gridlines.
  ctx.save();
  ctx.strokeStyle = 'rgba(61,43,26,0.18)';
  ctx.lineWidth = 1;
  for (let i = 0; i < 3; i++) {
    const gy = plotTop + ((plotBot - plotTop) * i) / 2;
    ctx.beginPath();
    ctx.moveTo(plotX, gy);
    ctx.lineTo(plotX + plotW, gy);
    ctx.stroke();
  }
  // Line.
  ctx.beginPath();
  pts.forEach((p, i) => {
    if (i === 0) ctx.moveTo(px(i), py(p.gold));
    else ctx.lineTo(px(i), py(p.gold));
  });
  ctx.lineWidth = 3;
  ctx.strokeStyle = C.gold;
  ctx.stroke();
  // Dots + values + stage labels.
  pts.forEach((p, i) => {
    ctx.beginPath();
    ctx.arc(px(i), py(p.gold), 5, 0, Math.PI * 2);
    ctx.fillStyle = C.red;
    ctx.fill();
    text(ctx, p.gold.toLocaleString('en-US'), px(i), py(p.gold) - 12, F.smallBold, C.ink, 'center');
    text(ctx, p.label, px(i), plotBot + 20, F.small, C.inkSoft, 'center');
  });
  ctx.restore();
}
