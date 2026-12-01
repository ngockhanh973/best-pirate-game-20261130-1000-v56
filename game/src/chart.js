// TIDEWRAKE v59 — chart: the minimap sea chart. Dark teal, faint grid,
// six ports, the gold route of the leg, and the YOU marker on GULLREST.
// The YOU label sits below-right of its marker and the GULLREST label
// above-left, so the two never touch (v58 let them overlap).

import { C, F, text } from './theme.js';

// Port positions as fractions of the chart rect.
const PORTS = [
  { name: 'MARROW', fx: 0.35, fy: 0.30 },
  { name: 'COPPERLAW', fx: 0.11, fy: 0.68 },
  { name: 'GULLREST', fx: 0.52, fy: 0.55 },
  { name: 'SALTPIRE', fx: 0.72, fy: 0.38 },
  { name: 'BLACKTIDE', fx: 0.87, fy: 0.62 },
  { name: 'WRECKBELL', fx: 0.52, fy: 0.82 },
];
// The leg's route, in port order.
const ROUTE = ['COPPERLAW', 'MARROW', 'GULLREST', 'SALTPIRE', 'BLACKTIDE'];

export function drawChart(ctx, x, y, w, h, title) {
  // Sea.
  ctx.save();
  ctx.beginPath();
  ctx.rect(x, y, w, h);
  ctx.fillStyle = C.tealDark;
  ctx.fill();
  ctx.clip();

  // Grid.
  ctx.strokeStyle = 'rgba(255,248,230,0.10)';
  ctx.lineWidth = 1;
  for (let i = 1; i < 4; i++) {
    const gx = x + (w * i) / 4;
    ctx.beginPath();
    ctx.moveTo(gx, y);
    ctx.lineTo(gx, y + h);
    ctx.stroke();
    const gy = y + (h * i) / 4;
    ctx.beginPath();
    ctx.moveTo(x, gy);
    ctx.lineTo(x + w, gy);
    ctx.stroke();
  }

  const at = (p) => [x + p.fx * w, y + p.fy * h];

  // Route line (gold).
  ctx.beginPath();
  for (const name of ROUTE) {
    const p = PORTS.find((q) => q.name === name);
    const [px, py] = at(p);
    if (name === ROUTE[0]) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.lineWidth = 2.5;
  ctx.strokeStyle = C.goldPale;
  ctx.stroke();

  // Ports: gold dots + cream labels.
  ctx.font = F.tiny;
  for (const p of PORTS) {
    const [px, py] = at(p);
    ctx.beginPath();
    ctx.arc(px, py, 4.5, 0, Math.PI * 2);
    ctx.fillStyle = C.goldPale;
    ctx.fill();
    ctx.lineWidth = 1.5;
    ctx.strokeStyle = C.tealDark;
    ctx.stroke();
  }
  // Labels: GULLREST above-left of its dot, the rest above their dots.
  for (const p of PORTS) {
    const [px, py] = at(p);
    if (p.name === 'GULLREST') {
      text(ctx, 'GULLREST', px - 8, py - 14, F.tiny, C.white, 'right');
    } else if (p.name === 'COPPERLAW') {
      text(ctx, 'COPPERLAW', px + 8, py - 8, F.tiny, C.white, 'left');
    } else if (p.name === 'WRECKBELL') {
      text(ctx, 'WRECKBELL', px, py + 18, F.tiny, C.white, 'center');
    } else {
      text(ctx, p.name, px, py - 10, F.tiny, C.white, 'center');
    }
  }

  // YOU marker on GULLREST: white ring + label below-right of the dot,
  // clear of the GULLREST label above it.
  const g = PORTS.find((p) => p.name === 'GULLREST');
  const [gx, gy] = at(g);
  ctx.beginPath();
  ctx.arc(gx, gy, 11, 0, Math.PI * 2);
  ctx.lineWidth = 2.5;
  ctx.strokeStyle = C.white;
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(gx, gy, 3.5, 0, Math.PI * 2);
  ctx.fillStyle = C.white;
  ctx.fill();
  text(ctx, 'YOU', gx + 16, gy + 20, "bold 12px Arial, 'DejaVu Sans', sans-serif", C.white, 'left');

  ctx.restore();

  // Frame + title.
  ctx.save();
  ctx.beginPath();
  ctx.rect(x, y, w, h);
  ctx.lineWidth = 2;
  ctx.strokeStyle = C.gold;
  ctx.stroke();
  ctx.restore();
  text(ctx, title, x + 10, y + 18, F.smallBold, C.goldPale, 'left');
}

// Pixel position of a port inside a chart rect (for the probe layout).
export function portPos(x, y, w, h, name) {
  const p = PORTS.find((q) => q.name === name);
  if (!p) return [x, y];
  return [x + p.fx * w, y + p.fy * h];
}
