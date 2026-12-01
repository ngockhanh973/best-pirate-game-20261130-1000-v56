// The chart of the six ports: one connected route line (never loose dots),
// Gullrest ringed as the next port. The same chart is drawn in shots 1, 3
// and 4, at different sizes, from the same port table. v56: the 12 isles
// are real markers too (ISLES in state.js) — the title counts them.
import { PORTS, ISLES } from './state.js';
import { PALETTE } from './theme.js';

export function drawChart(ctx, x, y, w, h) {
  ctx.save();
  ctx.fillStyle = PALETTE.panel;
  ctx.fillRect(x, y, w, h);
  ctx.lineWidth = 3;
  ctx.strokeStyle = PALETTE.panelLine;
  ctx.strokeRect(x, y, w, h);
  ctx.font = 'bold 20px Georgia, serif';
  ctx.fillStyle = PALETTE.gold;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  ctx.fillText('CHART — 6 PORTS', x + 14, y + 30);
  const px = (f) => x + 14 + f * (w - 28);
  const py = (f) => y + 40 + f * (h - 56);
  // Route line: Copperlaw -> Marrow -> Gullrest -> Saltpire.
  const route = ['COPPERLAW', 'MARROW', 'GULLREST', 'SALTPIRE'];
  ctx.strokeStyle = PALETTE.gold;
  ctx.lineWidth = 3;
  ctx.beginPath();
  route.forEach((name, i) => {
    const p = PORTS.find((q) => q.name === name);
    if (i === 0) ctx.moveTo(px(p.fx), py(p.fy));
    else ctx.lineTo(px(p.fx), py(p.fy));
  });
  ctx.stroke();
  // The 12 isles: small teal dots, no labels (the title counts them).
  for (const s of ISLES) {
    ctx.beginPath();
    ctx.arc(px(s.fx), py(s.fy), 3.5, 0, Math.PI * 2);
    ctx.fillStyle = '#7FB8A6';
    ctx.fill();
  }
  for (const p of PORTS) {
    const cx = px(p.fx);
    const cy = py(p.fy);
    ctx.beginPath();
    ctx.arc(cx, cy, 7, 0, Math.PI * 2);
    ctx.fillStyle = PALETTE.gold;
    ctx.fill();
    if (p.name === 'GULLREST') {
      ctx.beginPath();
      ctx.arc(cx, cy, 13, 0, Math.PI * 2);
      ctx.strokeStyle = PALETTE.cream;
      ctx.lineWidth = 2.5;
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(cx, cy, 19, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(242,230,201,0.55)';
      ctx.lineWidth = 1.5;
      ctx.stroke();
    }
    // Port labels: 13px, staggered so close neighbours never share a row.
    // MARROW (fx .32) and GULLREST (fx .55) are 70px apart — MARROW above,
    // GULLREST below. WRECKBELL and BLACKTIDE share fy .84 — WRECKBELL
    // below, BLACKTIDE above. (The old 15px all-above/all-below merged
    // both pairs into "MARROWGULLREST" / "WRECKBELLBLACKTIDE".)
    ctx.font = 'bold 13px Georgia, serif';
    ctx.fillStyle = PALETTE.cream;
    ctx.textAlign = 'center';
    let above = p.fy < 0.65;
    if (p.name === 'GULLREST') above = false;
    if (p.name === 'BLACKTIDE') above = true;
    ctx.fillText(p.name, cx, above ? cy - 14 : cy + 24);
  }
  ctx.restore();
  return { x, y, w, h };
}

// Small minimap (shot 1 wind panel, per gap 2: no full chart in shot 1,
// only a minimap in the corner). Same route + ports + isles, no labels.
export function drawMinimap(ctx, x, y, w, h) {
  ctx.save();
  ctx.fillStyle = '#0E3444';
  ctx.fillRect(x, y, w, h);
  ctx.lineWidth = 2;
  ctx.strokeStyle = PALETTE.gold;
  ctx.strokeRect(x, y, w, h);
  const px = (f) => x + 8 + f * (w - 16);
  const py = (f) => y + 14 + f * (h - 22);
  const route = ['COPPERLAW', 'MARROW', 'GULLREST', 'SALTPIRE'];
  ctx.strokeStyle = PALETTE.gold;
  ctx.lineWidth = 2;
  ctx.beginPath();
  route.forEach((name, i) => {
    const p = PORTS.find((q) => q.name === name);
    if (i === 0) ctx.moveTo(px(p.fx), py(p.fy));
    else ctx.lineTo(px(p.fx), py(p.fy));
  });
  ctx.stroke();
  for (const s of ISLES) {
    ctx.beginPath();
    ctx.arc(px(s.fx), py(s.fy), 2, 0, Math.PI * 2);
    ctx.fillStyle = '#7FB8A6';
    ctx.fill();
  }
  for (const p of PORTS) {
    ctx.beginPath();
    ctx.arc(px(p.fx), py(p.fy), 3.5, 0, Math.PI * 2);
    ctx.fillStyle = PALETTE.gold;
    ctx.fill();
    if (p.name === 'GULLREST') {
      ctx.beginPath();
      ctx.arc(px(p.fx), py(p.fy), 7, 0, Math.PI * 2);
      ctx.strokeStyle = PALETTE.cream;
      ctx.lineWidth = 1.5;
      ctx.stroke();
    }
  }
  ctx.font = 'bold 11px Georgia, serif';
  ctx.fillStyle = PALETTE.gold;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  ctx.fillText('CHART', x + 6, y + 12);
  ctx.restore();
  return { x, y, w, h };
}
