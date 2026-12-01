// The two sloops, told apart by silhouette: the crimson sloop flies one
// red triangular sail on a dark hull; the second sloop is a black silhouette.
import { PALETTE } from './theme.js';

export function drawSloop(ctx, x, y, scale, kind) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  // Wake + reflection: anchor the hull to the waterline. The hull's
  // waterline is y=0 and its bottom is y=+28, so the dark reflection
  // sits just under the hull and a pale foam arc trails to port (left).
  // Drawn first so the hull covers the reflection's top edge.
  ctx.save();
  ctx.globalAlpha = 0.32;
  ctx.fillStyle = '#04141B';
  ctx.beginPath();
  ctx.ellipse(0, 31, 80, 7, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.globalAlpha = 0.55;
  ctx.strokeStyle = 'rgba(242,230,201,0.6)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(-60, 33, 17, Math.PI * 1.1, Math.PI * 1.9);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(-90, 35, 10, Math.PI * 1.15, Math.PI * 1.85);
  ctx.stroke();
  ctx.restore();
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
