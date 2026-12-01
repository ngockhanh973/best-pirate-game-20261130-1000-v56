// The two sloops, told apart by silhouette: the crimson sloop flies one
// red triangular sail on a dark hull; the second sloop is a black silhouette.
import { PALETTE } from './theme.js';

export function drawSloop(ctx, x, y, scale, kind) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  const hull = kind === 'black' ? '#0A0A12' : '#241408';
  const sail = kind === 'black' ? '#0A0A12' : PALETTE.crimson;
  // Hull.
  ctx.beginPath();
  ctx.moveTo(-72, 0);
  ctx.quadraticCurveTo(-70, 22, -30, 28);
  ctx.lineTo(52, 28);
  ctx.quadraticCurveTo(74, 20, 76, -2);
  ctx.lineTo(60, -4);
  ctx.quadraticCurveTo(0, 12, -58, -4);
  ctx.closePath();
  ctx.fillStyle = hull;
  ctx.fill();
  if (kind !== 'black') {
    ctx.fillStyle = PALETTE.gold;
    for (let i = 0; i < 3; i++) ctx.fillRect(-48 + i * 40, 8, 10, 10);
  }
  // Mast + triangular sail.
  ctx.strokeStyle = hull;
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(0, -108);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(0, -106);
  ctx.lineTo(58, -8);
  ctx.lineTo(0, -8);
  ctx.closePath();
  ctx.fillStyle = sail;
  ctx.fill();
  ctx.strokeStyle = kind === 'black' ? '#0A0A12' : '#7E1420';
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.restore();
  return { x: x - 76 * scale, y: y - 108 * scale, w: 152 * scale, h: 136 * scale };
}
