// TIDEWRAKE chart: the six ports on a dark sea chart, the route inked from
// Copperlaw through Gullrest to you, every label clamped inside the map so
// no name ever falls off the edge.

import { CREAM, GOLD, INK, RED, NAVY, clamp, darkPanel, text, textL } from './theme.js';

export const PORTS = [
  { name: 'MORROW', x: 0.52, y: 0.16 },
  { name: 'SALTPIRE', x: 0.82, y: 0.30 },
  { name: 'GULLREST', x: 0.30, y: 0.55 },
  { name: 'COPPERLAW', x: 0.10, y: 0.68 },
  { name: 'BLACKTIDE', x: 0.68, y: 0.66 },
  { name: 'WRECKBELL', x: 0.44, y: 0.86 },
];
export const ROUTE = ['COPPERLAW', 'GULLREST', 'YOU'];

/**
 * Draw the chart panel. x,y,w,h is the whole panel; the map sits inside it
 * under the title. Records layout.minimap (with portLabels) for the probe.
 */
export function drawChart(ctx, layout, x, y, w, h) {
  const m = darkPanel(ctx, x, y, w, h, 12);
  text(ctx, 'CHART — 6 PORTS · F6 · 2 OF 12', x + w / 2, y + 20, 'bold 17px Georgia, serif', RED);
  const mapX = x + 14;
  const mapY = y + 36;
  const mapW = w - 28;
  const mapH = h - 50;
  // Chart grid.
  ctx.save();
  ctx.strokeStyle = 'rgba(246,239,220,0.16)';
  ctx.lineWidth = 1;
  for (let i = 1; i < 4; i += 1) {
    ctx.beginPath();
    ctx.moveTo(mapX + (mapW * i) / 4, mapY);
    ctx.lineTo(mapX + (mapW * i) / 4, mapY + mapH);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(mapX, mapY + (mapH * i) / 4);
    ctx.lineTo(mapX + mapW, mapY + (mapH * i) / 4);
    ctx.stroke();
  }
  ctx.restore();
  const at = (p) => ({ x: mapX + p.x * mapW, y: mapY + p.y * mapH });
  // Route: Copperlaw -> Gullrest -> you.
  const pts = ROUTE.map((name) => {
    if (name === 'YOU') return { x: mapX + 0.52 * mapW, y: mapY + 0.52 * mapH };
    return at(PORTS.find((p) => p.name === name));
  });
  ctx.save();
  ctx.strokeStyle = GOLD;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(pts[0].x, pts[0].y);
  ctx.lineTo(pts[1].x, pts[1].y);
  ctx.lineTo(pts[2].x, pts[2].y);
  ctx.stroke();
  ctx.restore();
  // Ports and their labels, clamped inside the map.
  const labels = [];
  for (const p of PORTS) {
    const pos = at(p);
    ctx.beginPath();
    ctx.arc(pos.x, pos.y, 6, 0, Math.PI * 2);
    ctx.fillStyle = GOLD;
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = NAVY;
    ctx.stroke();
    ctx.font = 'bold 14px Georgia, serif';
    const tw = ctx.measureText(p.name).width;
    const lx = clamp(pos.x - tw / 2, mapX + 2, mapX + mapW - tw - 2);
    const ly = clamp(pos.y - 16, mapY + 12, mapY + mapH - 8);
    textL(ctx, p.name, lx, ly, 'bold 14px Georgia, serif', CREAM);
    labels.push({ x: lx, y: ly - 7, w: tw, h: 14, name: p.name });
  }
  // You: a white ring on the route.
  const you = pts[2];
  ctx.beginPath();
  ctx.arc(you.x, you.y, 10, 0, Math.PI * 2);
  ctx.fillStyle = CREAM;
  ctx.fill();
  ctx.lineWidth = 3;
  ctx.strokeStyle = INK;
  ctx.stroke();
  ctx.font = 'bold 14px Georgia, serif';
  const ytw = ctx.measureText('YOU').width;
  const ylx = clamp(you.x - ytw / 2, mapX + 2, mapX + mapW - ytw - 2);
  const yly = clamp(you.y - 20, mapY + 12, mapY + mapH - 8);
  textL(ctx, 'YOU', ylx, yly, 'bold 14px Georgia, serif', CREAM);
  labels.push({ x: ylx, y: yly - 7, w: ytw, h: 14, name: 'YOU' });
  layout.minimap = { x, y, w, h, mapX, mapY, mapW, mapH, portLabels: labels };
  return m;
}
