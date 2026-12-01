// The cannon arc: one solid curve, drawn thick — a 12px gold outer stroke
// with a 5px cream core — from the muzzle to the rings, with a compact star
// burst at the rings' centre. It runs through open water, never under a
// panel: the caller keeps the chart clear of the arc's lane.
import { PALETTE } from './theme.js';

export const ARC_OUTER = 12;
export const ARC_INNER = 5;

export function arcPoints(muzzle, rings, heelDeg) {
  const bend = heelDeg * 7.5;
  const cx = (muzzle[0] + rings[0]) / 2 - bend * 0.4;
  const cy = Math.min(muzzle[1], rings[1]) - 60;
  return { muzzle, rings, control: [cx, cy] };
}

export function drawArc(ctx, muzzle, rings, heelDeg) {
  const { control } = arcPoints(muzzle, rings, heelDeg);
  ctx.save();
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(muzzle[0], muzzle[1]);
  ctx.quadraticCurveTo(control[0], control[1], rings[0], rings[1]);
  ctx.strokeStyle = PALETTE.gold;
  ctx.lineWidth = ARC_OUTER;
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(muzzle[0], muzzle[1]);
  ctx.quadraticCurveTo(control[0], control[1], rings[0], rings[1]);
  ctx.strokeStyle = PALETTE.cream;
  ctx.lineWidth = ARC_INNER;
  ctx.stroke();
  // Rings.
  for (const r of [46, 30, 14]) {
    ctx.beginPath();
    ctx.arc(rings[0], rings[1], r, 0, Math.PI * 2);
    ctx.strokeStyle = PALETTE.gold;
    ctx.lineWidth = 3;
    ctx.stroke();
  }
  // Compact star burst at the centre.
  ctx.fillStyle = '#FFD76A';
  ctx.beginPath();
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    const r = i % 2 === 0 ? 15 : 6;
    ctx.lineTo(rings[0] + Math.cos(a) * r, rings[1] + Math.sin(a) * r);
  }
  ctx.closePath();
  ctx.fill();
  ctx.restore();
  return {
    muzzle, rings, outer: ARC_OUTER, inner: ARC_INNER,
    x: Math.min(muzzle[0], control[0], rings[0]) - 50,
    y: Math.min(muzzle[1], control[1], rings[1]) - 50,
    w: 220, h: 260,
  };
}
