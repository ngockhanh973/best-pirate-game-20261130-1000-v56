// compass.js — the compass rose (the wind you can see).
// The rose sits bottom-left in the sail: a brass-rimmed circle, the four
// cardinals, and a needle that points at the wind's bearing (NW 315 in the
// sail, W 270 in the battle). It is the wind system made visible — the
// player reads the wind off the rose, not off a number alone.

import { windBearing } from './wind.js';

// Draw the rose at (cx, cy) with radius r. The needle points at the wind.
export function drawCompass(ctx, cx, cy, r, state) {
  ctx.save();
  // Brass rim + dark face.
  ctx.fillStyle = '#0B2B33';
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.fill();
  ctx.lineWidth = 5;
  ctx.strokeStyle = '#D9A441';
  ctx.stroke();
  ctx.lineWidth = 2;
  ctx.strokeStyle = '#8A6D3B';
  ctx.beginPath();
  ctx.arc(cx, cy, r - 8, 0, Math.PI * 2);
  ctx.stroke();
  // Cardinal ticks + letters.
  ctx.fillStyle = '#F5E9C8';
  ctx.font = '900 20px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('N', cx, cy - r + 20);
  ctx.fillText('S', cx, cy + r - 20);
  ctx.fillText('E', cx + r - 20, cy);
  ctx.fillText('W', cx - r + 20, cy);
  // Tick marks at the eight points.
  ctx.strokeStyle = 'rgba(245, 233, 200, 0.7)';
  ctx.lineWidth = 2;
  for (let i = 0; i < 8; i++) {
    const a = (i * Math.PI) / 4;
    const x1 = cx + Math.sin(a) * (r - 12);
    const y1 = cy - Math.cos(a) * (r - 12);
    const x2 = cx + Math.sin(a) * (r - 4);
    const y2 = cy - Math.cos(a) * (r - 4);
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();
  }
  // The needle: a gold arrow pointing at the wind's bearing.
  const bearing = (windBearing(state) * Math.PI) / 180;
  const nx = Math.sin(bearing);
  const ny = -Math.cos(bearing);
  ctx.fillStyle = '#F2C14E';
  ctx.beginPath();
  ctx.moveTo(cx + nx * (r - 18), cy + ny * (r - 18));
  ctx.lineTo(cx + ny * 7 - nx * 8, cy - nx * 7 - ny * 8);
  ctx.lineTo(cx - ny * 7 - nx * 8, cy + nx * 7 - ny * 8);
  ctx.closePath();
  ctx.fill();
  // Centre pin.
  ctx.fillStyle = '#A63A2E';
  ctx.beginPath();
  ctx.arc(cx, cy, 5, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}
