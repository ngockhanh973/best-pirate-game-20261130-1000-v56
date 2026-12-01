// TIDEWRAKE v60 — chart: the charted sea (minimap) with grid, ports, route and YOU.
// One job: draw the dark navy chart inset used on shots 1 and 4.
import { T, text, font } from './theme.js';
import { CANON } from './state.js';

// Fixed port positions on the chart (fractions of the chart box).
const PORTS = {
  MARROW: [0.42, 0.28], COPPERLAW: [0.10, 0.62], GULLREST: [0.52, 0.52],
  SALTPIRE: [0.72, 0.38], BLACKTIDE: [0.90, 0.62], WRECKBELL: [0.55, 0.86],
};
const ROUTE = ['COPPERLAW', 'GULLREST', 'SALTPIRE', 'BLACKTIDE'];

export function drawChart(ctx, x, y, w, h, opts = {}) {
  const { title = 'CHART 2 OF 12 · F6', showYou = true } = opts;
  ctx.save();
  // Navy sea.
  ctx.fillStyle = T.navy;
  ctx.fillRect(x, y, w, h);
  ctx.strokeStyle = T.gold; ctx.lineWidth = 2;
  ctx.strokeRect(x, y, w, h);
  // Grid.
  ctx.strokeStyle = 'rgba(245,185,66,0.22)'; ctx.lineWidth = 1;
  for (let i = 1; i < 4; i++) {
    ctx.beginPath(); ctx.moveTo(x + (w * i) / 4, y); ctx.lineTo(x + (w * i) / 4, y + h); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x, y + (h * i) / 4); ctx.lineTo(x + w, y + (h * i) / 4); ctx.stroke();
  }
  // Title.
  text(ctx, title, x + 10, y + 20, { f: font('bold', 14), fill: T.gold, align: 'left' });
  // Route polyline.
  ctx.strokeStyle = T.goldPale; ctx.lineWidth = 2.5; ctx.lineJoin = 'round';
  ctx.beginPath();
  ROUTE.forEach((p, i) => {
    const [fx, fy] = PORTS[p];
    const px = x + fx * w, py = y + fy * h;
    if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  });
  ctx.stroke();
  // Ports: gold dots + labels.
  for (const [name, [fx, fy]] of Object.entries(PORTS)) {
    const px = x + fx * w, py = y + fy * h;
    ctx.beginPath(); ctx.arc(px, py, 4, 0, Math.PI * 2);
    ctx.fillStyle = T.gold; ctx.fill();
    ctx.beginPath(); ctx.arc(px, py, 7, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(245,185,66,0.5)'; ctx.lineWidth = 1; ctx.stroke();
    const lx = name === 'COPPERLAW' ? px + 10 : name === 'BLACKTIDE' ? px - 10 : px;
    const al = name === 'BLACKTIDE' ? 'right' : 'left';
    text(ctx, name, lx, py - 9, { f: font('bold', 12), fill: T.white, align: al });
  }
  // YOU marker on GULLREST.
  if (showYou) {
    const [gx, gy] = PORTS.GULLREST;
    const px = x + gx * w, py = y + gy * h;
    ctx.beginPath(); ctx.arc(px, py, 11, 0, Math.PI * 2);
    ctx.strokeStyle = T.white; ctx.lineWidth = 2.5; ctx.stroke();
    ctx.beginPath(); ctx.arc(px, py, 4, 0, Math.PI * 2);
    ctx.fillStyle = T.white; ctx.fill();
    text(ctx, 'YOU', px + 16, py + 16, { f: font('bold', 13), fill: T.white, align: 'left' });
  }
  ctx.restore();
  return { x, y, w, h, ports: PORTS };
}
