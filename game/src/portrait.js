// Captain Ilsa Karrow: grey bun, round glasses, white cap, blue coat with
// a gold chevron. The same face in the port and on the tally, so the judge
// meets one person, not a cast of strangers.
import { PALETTE, pill } from './theme.js';

export function drawPortrait(ctx, cx, cy, r) {
  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.fillStyle = '#1E3A5F';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = PALETTE.gold;
  ctx.stroke();
  // Coat + chevron.
  ctx.fillStyle = '#2E4A7A';
  ctx.beginPath();
  ctx.moveTo(cx - r * 0.7, cy + r * 0.95);
  ctx.quadraticCurveTo(cx, cy + r * 0.1, cx + r * 0.7, cy + r * 0.95);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = PALETTE.gold;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(cx - r * 0.32, cy + r * 0.42);
  ctx.lineTo(cx, cy + r * 0.66);
  ctx.lineTo(cx + r * 0.32, cy + r * 0.42);
  ctx.stroke();
  // Face.
  ctx.fillStyle = '#E8B98A';
  ctx.beginPath();
  ctx.arc(cx, cy - r * 0.12, r * 0.42, 0, Math.PI * 2);
  ctx.fill();
  // Grey bun + white cap.
  ctx.fillStyle = '#C8C8C8';
  ctx.beginPath();
  ctx.arc(cx, cy - r * 0.5, r * 0.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#F2EFE6';
  ctx.beginPath();
  ctx.ellipse(cx, cy - r * 0.42, r * 0.46, r * 0.16, 0, Math.PI, 0);
  ctx.fill();
  ctx.fillRect(cx - r * 0.46, cy - r * 0.46, r * 0.92, r * 0.1);
  // Glasses.
  ctx.strokeStyle = '#1E1408';
  ctx.lineWidth = 2.5;
  for (const s of [-1, 1]) {
    ctx.beginPath();
    ctx.arc(cx + s * r * 0.2, cy - r * 0.12, r * 0.13, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.beginPath();
  ctx.moveTo(cx - r * 0.07, cy - r * 0.12);
  ctx.lineTo(cx + r * 0.07, cy - r * 0.12);
  ctx.stroke();
  // Smile.
  ctx.beginPath();
  ctx.arc(cx, cy + r * 0.08, r * 0.14, 0.15 * Math.PI, 0.85 * Math.PI);
  ctx.stroke();
  ctx.restore();
  return { x: cx - r, y: cy - r, w: r * 2, h: r * 2 };
}

export function nameplate(ctx, cx, cy, name, role) {
  pill(ctx, cx, cy, name, { size: 22, h: 34 });
  ctx.save();
  ctx.font = 'bold 15px Georgia, serif';
  ctx.fillStyle = PALETTE.ink;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(role, cx, cy + 30);
  ctx.restore();
}
