// portrait.js — officer portraits, drawn in a few strokes each: a face, a
// hat or bandana, and the one feature that tells them apart at a glance.
// ILSA wears a captain's hat and spectacles; MAREN a red bandana and a
// smile; TAREK a beard and a headband.

/** Draw one officer's portrait in a circle at (cx, cy), radius r. */
export function drawPortrait(ctx, cx, cy, r, kind) {
  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.fillStyle = '#e8c39a';
  ctx.fill();
  ctx.lineWidth = 2;
  ctx.strokeStyle = '#8a6d1f';
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.clip();
  if (kind === 'captain') {
    // Captain's hat (dark, wide brim) and spectacles.
    ctx.fillStyle = '#2a2a3a';
    ctx.fillRect(cx - r, cy - r, r * 2, r * 0.55);
    ctx.fillRect(cx - r * 0.7, cy - r * 1.05, r * 1.4, r * 0.6);
    ctx.strokeStyle = '#2a1f14';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(cx - r * 0.32, cy - r * 0.05, r * 0.2, 0, Math.PI * 2);
    ctx.arc(cx + r * 0.32, cy - r * 0.05, r * 0.2, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(cx - r * 0.12, cy - r * 0.05);
    ctx.lineTo(cx + r * 0.12, cy - r * 0.05);
    ctx.stroke();
  } else if (kind === 'sail') {
    // Red bandana, tied at the side, and a smile.
    ctx.fillStyle = '#a83a3a';
    ctx.fillRect(cx - r, cy - r, r * 2, r * 0.5);
    ctx.beginPath();
    ctx.moveTo(cx + r * 0.7, cy - r * 0.5);
    ctx.lineTo(cx + r * 1.15, cy - r * 0.1);
    ctx.lineTo(cx + r * 0.7, cy + r * 0.1);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = '#2a1f14';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(cx, cy + r * 0.2, r * 0.35, 0.15 * Math.PI, 0.85 * Math.PI);
    ctx.stroke();
  } else {
    // Beard and a dark headband.
    ctx.fillStyle = '#2a1f14';
    ctx.beginPath();
    ctx.arc(cx, cy + r * 0.45, r * 0.75, 0, Math.PI);
    ctx.fill();
    ctx.fillRect(cx - r, cy - r * 0.75, r * 2, r * 0.3);
    ctx.fillStyle = '#c9a227';
    ctx.fillRect(cx - r * 0.2, cy - r * 0.75, r * 0.4, r * 0.3);
  }
  // Eyes (all three) and a plain mouth for the captain and the gunner.
  ctx.fillStyle = '#2a1f14';
  ctx.beginPath();
  ctx.arc(cx - r * 0.32, cy - r * 0.05, r * 0.07, 0, Math.PI * 2);
  ctx.arc(cx + r * 0.32, cy - r * 0.05, r * 0.07, 0, Math.PI * 2);
  ctx.fill();
  if (kind !== 'sail') {
    ctx.strokeStyle = '#2a1f14';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(cx - r * 0.25, cy + r * 0.45);
    ctx.lineTo(cx + r * 0.25, cy + r * 0.45);
    ctx.stroke();
  }
  ctx.restore();
}
