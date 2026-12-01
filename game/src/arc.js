// TIDEWRAKE cannon arc: one thick arc from the bow to the enemy, gold balls
// riding it, the range in a big red pill like a chart office stamp, and the
// shot named with its range and its guns. The arc is the shot you can see.

import { CREAM, GOLD, RED, INK, pill, text } from './theme.js';

/** Quadratic arc from the muzzle over the sea to the target. lift is how high it rises. */
export function arcPoint(muzzle, target, t, lift = 100) {
  const cx = (muzzle.x + target.x) / 2;
  const cy = Math.min(muzzle.y, target.y) - lift;
  const u = 1 - t;
  return {
    x: u * u * muzzle.x + 2 * u * t * cx + t * t * target.x,
    y: u * u * muzzle.y + 2 * u * t * cy + t * t * target.y,
  };
}

/** Draw the arc path: a gold outer glow, then a thick white core. */
export function drawArcPath(ctx, muzzle, target, lift = 100) {
  const cx = (muzzle.x + target.x) / 2;
  const cy = Math.min(muzzle.y, target.y) - lift;
  ctx.save();
  ctx.lineCap = 'round';
  ctx.strokeStyle = GOLD;
  ctx.globalAlpha = 0.55;
  ctx.lineWidth = 10;
  ctx.beginPath();
  ctx.moveTo(muzzle.x, muzzle.y);
  ctx.quadraticCurveTo(cx, cy, target.x, target.y);
  ctx.stroke();
  ctx.globalAlpha = 1;
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(muzzle.x, muzzle.y);
  ctx.quadraticCurveTo(cx, cy, target.x, target.y);
  ctx.stroke();
  ctx.restore();
}

/** Draw the live volley balls riding the arc. Each ball is a gold shot. */
export function drawBalls(ctx, muzzle, target, shots, lift = 100) {
  for (const b of shots) {
    const p = arcPoint(muzzle, target, b.t, lift);
    ctx.beginPath();
    ctx.arc(p.x, p.y, 10, 0, Math.PI * 2);
    ctx.fillStyle = GOLD;
    ctx.fill();
    ctx.lineWidth = 3;
    ctx.strokeStyle = INK;
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(p.x - 3, p.y - 3, 3, 0, Math.PI * 2);
    ctx.fillStyle = '#fff3c4';
    ctx.fill();
  }
}

/**
 * The range pill: big and red, the way a chart office stamps a range.
 * Records layout.rangePill for the probe.
 */
export function drawRangePill(ctx, layout, x, y, rangeNm, balls) {
  const r = pill(ctx, x, y, 292, 46, RED, `RANGE ${rangeNm} nm · ${balls} BALLS`, 'bold 23px Georgia, serif', CREAM, '#7d0d18');
  layout.rangePill = { ...r, fill: 'red' };
  return r;
}

/** The shot pill under the arc: what is loaded, how far, how many guns. */
export function drawShotPill(ctx, layout, x, y, shot, metres, guns) {
  const r = pill(ctx, x, y, 300, 42, CREAM, `${shot} SHOT · ${metres} m · ${guns} GUNS`, 'bold 20px Georgia, serif', INK, '#3a2a1a');
  layout.shotPill = r;
  return r;
}

/** The target ring around the enemy ship. */
export function drawTargetRing(ctx, layout, cx, cy, r) {
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.lineWidth = 4;
  ctx.strokeStyle = GOLD;
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(cx, cy, r - 9, 0, Math.PI * 2);
  ctx.lineWidth = 2;
  ctx.strokeStyle = 'rgba(212,160,23,0.6)';
  ctx.stroke();
  layout.targetRing = { x: cx, y: cy, r };
}
