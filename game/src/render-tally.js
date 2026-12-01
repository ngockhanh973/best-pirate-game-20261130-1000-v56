// TIDEWRAKE v61 — shot 4: tally. The debrief shot.
// The ledger adds up in the open (1240 − 180 + 1400 + 640 − 240 = 2860),
// the gold line climbs the same four numbers, the chart shows where the
// leg went, the grade is a letter you can read at 300px, and the next
// voyage is a real pick of three — plus the wind read, 3/3, all called.
import { W, H, panel, darkPanel, txt, headline, goldline, INK, CREAM, GOLD, RED, GREEN, NAVY } from './theme.js';
import { drawTopStrip, drawFooter } from './hud.js';
import { drawChart } from './chart.js';
import { LEDGER, LEDGER_FINAL, NEXT_VOYAGES } from './state.js';

const fmt = (n) => (n >= 0 ? `+${n.toLocaleString('en-US')}` : `−${Math.abs(n).toLocaleString('en-US')}`);

function drawLedger(ctx, x, y, w, h) {
  panel(ctx, x, y, w, h, { r: 10 });
  txt(ctx, 'LEDGER — LEG 2', x + 16, y + 28, 17, RED, '"Trebuchet MS", Verdana, sans-serif', 'left', 'bold');
  let yy = y + 58;
  for (const row of LEDGER) {
    txt(ctx, row.label, x + 16, yy, 17, INK, '"Trebuchet MS", Verdana, sans-serif', 'left', 'bold');
    txt(ctx, fmt(row.value), x + w - 16, yy, 17, row.value >= 0 ? GREEN : RED, '"Trebuchet MS", Verdana, sans-serif', 'right', 'bold');
    yy += 28;
  }
  ctx.strokeStyle = '#6b4f2a';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(x + 16, yy - 6);
  ctx.lineTo(x + w - 16, yy - 6);
  ctx.stroke();
  txt(ctx, 'FINAL', x + 16, yy + 24, 19, RED, '"Trebuchet MS", Verdana, sans-serif', 'left', 'bold');
  txt(ctx, LEDGER_FINAL.toLocaleString('en-US'), x + w - 16, yy + 24, 19, RED, '"Trebuchet MS", Verdana, sans-serif', 'right', 'bold');
  return { x, y, w, h };
}

function drawGoldLine(ctx, x, y, w, h) {
  panel(ctx, x, y, w, h, { r: 10 });
  txt(ctx, 'GOLD — THE LEG', x + 16, y + 28, 17, RED, '"Trebuchet MS", Verdana, sans-serif', 'left', 'bold');
  const pts = [
    { label: 'SAIL', value: 1240 },
    { label: 'PORT', value: 1060 },
    { label: 'BATTLE', value: 2460 },
    { label: 'TALLY', value: 2860 },
  ];
  const gx = x + 24;
  const gy = y + 52;
  const gw = w - 48;
  const gh = h - 92;
  const min = 1000;
  const max = 3000;
  const px = (i) => gx + (gw * i) / (pts.length - 1);
  const py = (v) => gy + gh - ((v - min) / (max - min)) * gh;
  ctx.save();
  ctx.beginPath();
  pts.forEach((p, i) => {
    if (i === 0) ctx.moveTo(px(i), py(p.value));
    else ctx.lineTo(px(i), py(p.value));
  });
  ctx.strokeStyle = GOLD;
  ctx.lineWidth = 3;
  ctx.stroke();
  pts.forEach((p, i) => {
    ctx.beginPath();
    ctx.arc(px(i), py(p.value), 6, 0, Math.PI * 2);
    ctx.fillStyle = RED;
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = '#fdf6e3';
    ctx.stroke();
    txt(ctx, p.value.toLocaleString('en-US'), px(i), py(p.value) - 12, 15, INK, '"Trebuchet MS", Verdana, sans-serif', 'center', 'bold');
    txt(ctx, p.label, px(i), gy + gh + 22, 14, INK, '"Trebuchet MS", Verdana, sans-serif', 'center', 'bold');
  });
  ctx.restore();
  return { x, y, w, h };
}

export function renderTally(ctx, game) {
  const { state: s, assets } = game;
  ctx.drawImage(assets.tally, 0, 0, W, H);
  const layout = {};
  layout.topStrip = drawTopStrip(ctx, s);

  headline(ctx, 'LEG 2 TALLIED', 640, 200, 88);
  layout.headline = { text: 'LEG 2 TALLIED', x: 240, y: 126, w: 800, h: 88, px: 88 };
  goldline(ctx, 'GOLD 2,860 · GRADE A · 1 PRIZE · 1 SLOOP SUNK · ☆ NEW BEST', 640, 240, 28);

  // The grade, big enough to read at 300px.
  ctx.save();
  ctx.beginPath();
  ctx.arc(1120, 175, 58, 0, Math.PI * 2);
  ctx.fillStyle = CREAM;
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = RED;
  ctx.stroke();
  ctx.restore();
  txt(ctx, 'A', 1120, 205, 84, RED, 'Georgia, "Times New Roman", serif', 'center', 'bold');
  layout.grade = { x: 1062, y: 117, w: 116, h: 116 };

  layout.ledger = drawLedger(ctx, 40, 280, 360, 260);
  layout.minimap = drawChart(ctx, 460, 280, 360, 260, s);
  layout.goldChart = drawGoldLine(ctx, 880, 280, 360, 260);

  darkPanel(ctx, 240, 552, 560, 40, { r: 20 });
  txt(ctx, '✓ REACH GULLREST · ✓ DUMP CARGO · ✓ SINK THE SLOOP', 520, 578, 16, CREAM, '"Trebuchet MS", Verdana, sans-serif', 'center', 'bold');
  layout.checklist = { x: 240, y: 552, w: 560, h: 40 };
  darkPanel(ctx, 820, 552, 220, 40, { r: 20 });
  txt(ctx, 'READ 3/3 ✓ ALL RIGHT', 930, 578, 16, GOLD, '"Trebuchet MS", Verdana, sans-serif', 'center', 'bold');
  layout.readPill = { x: 820, y: 552, w: 220, h: 40 };

  goldline(ctx, 'NEXT VOYAGE — PICK 1 OF 3', 640, 630, 26);
  layout.voyages = NEXT_VOYAGES.map((v, i) => {
    const x = 170 + i * 330;
    panel(ctx, x, 640, 280, 60, { r: 10 });
    txt(ctx, `${v.n} · ${v.name}`, x + 140, 668, 18, INK, '"Trebuchet MS", Verdana, sans-serif', 'center', 'bold');
    txt(ctx, v.sub, x + 140, 690, 15, INK, '"Trebuchet MS", Verdana, sans-serif', 'center');
    return { x, y: 640, w: 280, h: 60, name: v.name };
  });

  darkPanel(ctx, 430, 710, 420, 40, { r: 20, fill: '#8a6d2b', border: GOLD });
  txt(ctx, 'BEST LEG 2,860 · SAIL LEG 3 → [Enter]', 640, 736, 17, CREAM, '"Trebuchet MS", Verdana, sans-serif', 'center', 'bold');
  layout.bestLeg = { x: 430, y: 710, w: 420, h: 40 };

  layout.bottomBar = drawFooter(ctx, s);
  layout.bottomBar.text = `BALLAST ${s.ballast}t · HEEL ${s.heel}° · WIND ${s.wind} · GOLD ${s.gold.toLocaleString('en-US')} · HULL ${s.hull}%`;
  layout.camera = { x: 640, y: 400 };
  game.layout = layout;
}
