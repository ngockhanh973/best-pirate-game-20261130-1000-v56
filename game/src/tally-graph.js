// Tally mini-graphs: the heel line 14 -> 20 -> 9 and the wind line
// 14 -> 14 -> 18, drawn as one connected line each, with end values labelled.
import { PALETTE } from './theme.js';

export function drawMiniGraph(ctx, x, y, w, h, title, points, color, lo, hi) {
  ctx.save();
  ctx.fillStyle = '#FFF8E6';
  ctx.fillRect(x, y, w, h);
  ctx.strokeStyle = PALETTE.ink;
  ctx.lineWidth = 2;
  ctx.strokeRect(x, y, w, h);
  ctx.font = 'bold 16px Georgia, serif';
  ctx.fillStyle = PALETTE.crimson;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  ctx.fillText(title, x + 8, y + 20);
  const px = (i) => x + 18 + (i / (points.length - 1)) * (w - 36);
  const py = (v) => y + h - 14 - ((v - lo) / (hi - lo)) * (h - 40);
  ctx.strokeStyle = color;
  ctx.lineWidth = 3;
  ctx.beginPath();
  points.forEach((v, i) => {
    if (i === 0) ctx.moveTo(px(i), py(v));
    else ctx.lineTo(px(i), py(v));
  });
  ctx.stroke();
  ctx.font = 'bold 15px Georgia, serif';
  points.forEach((v, i) => {
    ctx.beginPath();
    ctx.arc(px(i), py(v), 5, 0, Math.PI * 2);
    ctx.fillStyle = color;
    ctx.fill();
    ctx.fillStyle = PALETTE.ink;
    ctx.textAlign = i === 0 ? 'left' : i === points.length - 1 ? 'right' : 'center';
    ctx.fillText(String(v), px(i), i === 1 ? py(v) - 10 : py(v) + 18);
  });
  ctx.restore();
  return { x, y, w, h };
}
