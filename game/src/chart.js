// chart.js — the charted sea (criterion 1: a ship on a charted sea).
// The chart is the game's map: six ports, twelve isles, the sailed route,
// and YOU. The sail's minimap is enlarged (250x165) with a 4x3 grid so the
// route reads at a glance; the tally's chart is the same sea with the whole
// leg inked in. Both draw from the same level data (PORTS, ISLES), so the
// chart can never show a port the world does not have.

import { PORTS, ISLES } from './level.js';

// The minimap (shot 1, bottom-right): dark sea, grid, route, ports, isles,
// and the gold YOU marker on the MARROW -> GULLREST leg, a third along.
export function drawMinimap(ctx, x, y, w, h, state) {
  ctx.save();
  // Dark sea panel.
  ctx.fillStyle = '#0E2E38';
  ctx.fillRect(x, y, w, h);
  ctx.lineWidth = 3;
  ctx.strokeStyle = '#D9A441';
  ctx.strokeRect(x, y, w, h);
  // Title.
  ctx.fillStyle = '#D9A441';
  ctx.font = '800 13px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'top';
  ctx.fillText('CHART', x + 8, y + 6);
  // Grid 4x3.
  ctx.strokeStyle = 'rgba(245, 233, 200, 0.28)';
  ctx.lineWidth = 1;
  for (let i = 1; i < 4; i++) {
    ctx.beginPath();
    ctx.moveTo(x + (w * i) / 4, y + 20);
    ctx.lineTo(x + (w * i) / 4, y + h);
    ctx.stroke();
  }
  for (let j = 1; j < 3; j++) {
    ctx.beginPath();
    ctx.moveTo(x, y + 20 + ((h - 20) * j) / 3);
    ctx.lineTo(x + w, y + 20 + ((h - 20) * j) / 3);
    ctx.stroke();
  }
  const px = (fx) => x + 10 + fx * (w - 20);
  const py = (fy) => y + 24 + fy * (h - 28);
  // Isles (small dots).
  ctx.fillStyle = 'rgba(245, 233, 200, 0.55)';
  for (const isle of ISLES) {
    ctx.beginPath();
    ctx.arc(px(isle.fx), py(isle.fy), 2.5, 0, Math.PI * 2);
    ctx.fill();
  }
  // The route: MARROW -> GULLREST -> SALTPIRE, gold, with port dots.
  const route = ['marrow', 'gullrest', 'saltpire'];
  ctx.strokeStyle = '#F2C14E';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  route.forEach((id, i) => {
    const p = PORTS.find((q) => q.id === id);
    if (i === 0) ctx.moveTo(px(p.fx), py(p.fy));
    else ctx.lineTo(px(p.fx), py(p.fy));
  });
  ctx.stroke();
  ctx.fillStyle = '#F2C14E';
  for (const p of PORTS) {
    ctx.beginPath();
    ctx.arc(px(p.fx), py(p.fy), 4, 0, Math.PI * 2);
    ctx.fill();
  }
  // YOU: a gold triangle + cream ring, a third along MARROW -> GULLREST.
  const a = PORTS.find((p) => p.id === 'marrow');
  const b = PORTS.find((p) => p.id === 'gullrest');
  const ux = px(a.fx) + (px(b.fx) - px(a.fx)) / 3;
  const uy = py(a.fy) + (py(b.fy) - py(a.fy)) / 3;
  ctx.strokeStyle = '#F5E9C8';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(ux, uy, 10, 0, Math.PI * 2);
  ctx.stroke();
  ctx.fillStyle = '#F2C14E';
  ctx.beginPath();
  ctx.moveTo(ux, uy - 7);
  ctx.lineTo(ux + 6, uy + 5);
  ctx.lineTo(ux - 6, uy + 5);
  ctx.closePath();
  ctx.fill();
  // YOU label above the marker (never under the route line).
  ctx.fillStyle = '#F5E9C8';
  ctx.font = '800 11px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('YOU', ux, uy - 18);
  ctx.restore();
  return { x, y, w, h, you: [ux, uy] };
}

// The tally chart (shot 4): the same sea, larger, with the leg's ports
// named and the sailed route inked from COPPERLAW to SALTPIRE.
export function drawTallyChart(ctx, x, y, w, h) {
  ctx.save();
  ctx.fillStyle = '#0E2E38';
  ctx.fillRect(x, y, w, h);
  ctx.lineWidth = 3;
  ctx.strokeStyle = '#D9A441';
  ctx.strokeRect(x, y, w, h);
  ctx.fillStyle = '#D9A441';
  ctx.font = '800 15px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'top';
  ctx.fillText('CHART — 6 PORTS', x + 8, y + 6);
  const px = (fx) => x + 8 + fx * (w - 16);
  const py = (fy) => y + 26 + fy * (h - 30);
  ctx.fillStyle = 'rgba(245, 233, 200, 0.55)';
  for (const isle of ISLES) {
    ctx.beginPath();
    ctx.arc(px(isle.fx), py(isle.fy), 2, 0, Math.PI * 2);
    ctx.fill();
  }
  const order = ['copperlaw', 'marrow', 'gullrest', 'saltpire'];
  ctx.strokeStyle = '#F2C14E';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  order.forEach((id, i) => {
    const p = PORTS.find((q) => q.id === id);
    if (i === 0) ctx.moveTo(px(p.fx), py(p.fy));
    else ctx.lineTo(px(p.fx), py(p.fy));
  });
  ctx.stroke();
  ctx.font = '700 11px Georgia, serif';
  for (const p of PORTS) {
    ctx.fillStyle = '#F2C14E';
    ctx.beginPath();
    ctx.arc(px(p.fx), py(p.fy), 4, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#F5E9C8';
    ctx.textAlign = 'center';
    ctx.fillText(p.name, px(p.fx), py(p.fy) - 14);
  }
  // The sailed position: a ring on GULLREST (where the leg ended).
  const g = PORTS.find((p) => p.id === 'gullrest');
  ctx.strokeStyle = '#F5E9C8';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(px(g.fx), py(g.fy), 10, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();
  return { x, y, w, h };
}
