// TIDEWRAKE v61 — the chart.
// The map is a headline feature, not a corner stamp: a big cream panel
// with a readable route, like the feed's best entries. Six ports, one
// route (COPPERLAW -> GULLREST -> BLACKTIDE), YOU on GULLREST. Labels sit
// on their own side of each dot so GULLREST and YOU never collide.
import { panel, txt, INK, NAVY, GOLD, GOLD2, RED, SANS, SERIF } from './theme.js';

const PORTS = [
  { name: 'MARROW', fx: 0.5, fy: 0.14, lx: 0, ly: -14 },
  { name: 'SALTPIRE', fx: 0.78, fy: 0.28, lx: 6, ly: -12 },
  { name: 'GULLREST', fx: 0.52, fy: 0.52, lx: -8, ly: -14, align: 'right' },
  { name: 'COPPERLAW', fx: 0.22, fy: 0.62, lx: 10, ly: 4 },
  { name: 'BLACKTIDE', fx: 0.8, fy: 0.66, lx: -10, ly: -14, align: 'right' },
  { name: 'WRECKBELL', fx: 0.52, fy: 0.86, lx: 0, ly: 20 },
];
const ROUTE = ['COPPERLAW', 'GULLREST', 'BLACKTIDE'];

export function drawChart(ctx, x, y, w, h, s) {
  panel(ctx, x, y, w, h, { fill: '#f3e7c8', r: 10 });
  const ix = x + 12;
  const iy = y + 34;
  const iw = w - 24;
  const ih = h - 46;
  // Sea.
  ctx.save();
  ctx.fillStyle = '#22385e';
  ctx.fillRect(ix, iy, iw, ih);
  // Grid.
  ctx.strokeStyle = 'rgba(232,182,76,0.28)';
  ctx.lineWidth = 1;
  for (let i = 1; i < 6; i++) {
    ctx.beginPath();
    ctx.moveTo(ix + (iw * i) / 6, iy);
    ctx.lineTo(ix + (iw * i) / 6, iy + ih);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(ix, iy + (ih * i) / 5);
    ctx.lineTo(ix + iw, iy + (ih * i) / 5);
    ctx.stroke();
  }
  const at = (p) => ({ x: ix + p.fx * iw, y: iy + p.fy * ih });
  // Route.
  ctx.beginPath();
  ROUTE.forEach((name, i) => {
    const p = at(PORTS.find((q) => q.name === name));
    if (i === 0) ctx.moveTo(p.x, p.y);
    else ctx.lineTo(p.x, p.y);
  });
  ctx.strokeStyle = GOLD2;
  ctx.lineWidth = 3;
  ctx.stroke();
  // Ports.
  for (const p of PORTS) {
    const q = at(p);
    ctx.beginPath();
    ctx.arc(q.x, q.y, 6, 0, Math.PI * 2);
    ctx.fillStyle = GOLD2;
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = '#fdf6e3';
    ctx.stroke();
    txt(ctx, p.name, q.x + p.lx, q.y + p.ly, 14, '#fdf6e3', SANS, p.align ?? 'center', 'bold');
  }
  // YOU, on GULLREST: a ring below the label, never on top of it.
  const you = at(PORTS.find((q) => q.name === 'GULLREST'));
  ctx.beginPath();
  ctx.arc(you.x, you.y, 13, 0, Math.PI * 2);
  ctx.strokeStyle = '#fdf6e3';
  ctx.lineWidth = 3;
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(you.x, you.y, 5, 0, Math.PI * 2);
  ctx.fillStyle = '#fdf6e3';
  ctx.fill();
  txt(ctx, 'YOU', you.x, you.y + 30, 14, '#fdf6e3', SANS, 'center', 'bold');
  ctx.restore();
  txt(ctx, 'CHART — 6 PORTS · F6 · 2 OF 12', x + 14, y + 22, 15, RED, SANS, 'left', 'bold');
  return { x, y, w, h };
}
