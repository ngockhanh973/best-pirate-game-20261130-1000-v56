// The compass: 120px across, big enough to read at 300px. The needle
// points at the live wind heading — NW on the sail, W in the battle.
import { PALETTE } from './theme.js';

export const COMPASS_DIAMETER = 120;

export function drawCompass(ctx, cx, cy, r, headingDeg) {
  const a = ((headingDeg - 90) * Math.PI) / 180;
  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.fillStyle = '#0E1A2E';
  ctx.fill();
  ctx.lineWidth = 5;
  ctx.strokeStyle = PALETTE.gold;
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(cx, cy, r - 9, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(217,164,65,0.5)';
  ctx.lineWidth = 1.5;
  ctx.stroke();
  // Ticks.
  for (let i = 0; i < 12; i++) {
    const t = (i / 12) * Math.PI * 2;
    const r0 = r - 10;
    const r1 = r - (i % 3 === 0 ? 22 : 16);
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(t) * r0, cy + Math.sin(t) * r0);
    ctx.lineTo(cx + Math.cos(t) * r1, cy + Math.sin(t) * r1);
    ctx.strokeStyle = PALETTE.cream;
    ctx.lineWidth = 2;
    ctx.stroke();
  }
  // Cardinal letters.
  ctx.font = 'bold 20px Georgia, serif';
  ctx.fillStyle = PALETTE.cream;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('N', cx, cy - r + 26);
  ctx.fillText('S', cx, cy + r - 26);
  ctx.fillText('E', cx + r - 26, cy);
  ctx.fillText('W', cx - r + 26, cy);
  // Needle: red north half, cream south half.
  ctx.rotate(a + Math.PI / 2);
  ctx.translate(cx, cy);
  ctx.beginPath();
  ctx.moveTo(0, -r + 30);
  ctx.lineTo(10, 0);
  ctx.lineTo(-10, 0);
  ctx.closePath();
  ctx.fillStyle = PALETTE.crimson;
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(0, r - 30);
  ctx.lineTo(10, 0);
  ctx.lineTo(-10, 0);
  ctx.closePath();
  ctx.fillStyle = PALETTE.cream;
  ctx.fill();
  ctx.beginPath();
  ctx.arc(0, 0, 6, 0, Math.PI * 2);
  ctx.fillStyle = PALETTE.gold;
  ctx.fill();
  ctx.restore();
  return { x: cx - r, y: cy - r, w: r * 2, h: r * 2, diameter: r * 2 };
}
