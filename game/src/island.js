// Islands: a sand bar, two palms, and a label that always sits clear of
// the island itself. Marrow Cay is the one the brief pins top-left in shot 3.
import { PALETTE, label } from './theme.js';

export function drawIsland(ctx, x, y, w, name, labelAbove = true) {
  ctx.save();
  // Sand bar.
  ctx.fillStyle = '#C9A86A';
  ctx.beginPath();
  ctx.ellipse(x, y, w / 2, w / 7, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#E0C48F';
  ctx.beginPath();
  ctx.ellipse(x - w * 0.08, y - w * 0.02, w / 3, w / 10, -0.1, 0, Math.PI * 2);
  ctx.fill();
  // Two palms.
  for (const px of [x - w * 0.18, x + w * 0.16]) {
    ctx.strokeStyle = '#5A3A1A';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(px, y - 4);
    ctx.quadraticCurveTo(px + 6, y - 34, px + 16, y - 44);
    ctx.stroke();
    ctx.strokeStyle = '#2E6B34';
    ctx.lineWidth = 4;
    for (let i = 0; i < 4; i++) {
      const a = -Math.PI / 2 + (i - 1.5) * 0.5;
      ctx.beginPath();
      ctx.moveTo(px + 16, y - 44);
      ctx.quadraticCurveTo(
        px + 16 + Math.cos(a) * 22, y - 44 + Math.sin(a) * 12,
        px + 16 + Math.cos(a) * 34, y - 44 + Math.sin(a) * 26,
      );
      ctx.stroke();
    }
  }
  ctx.restore();
  const labelY = y - w * 0.22 - 8;
  if (labelAbove) label(ctx, name, x, labelY, 24, PALETTE.white, 'center');
  return { x: x - w / 2, y: y - w * 0.22 - 34, w, h: w * 0.36 + 34, label: name, labelX: x, labelY };
}
