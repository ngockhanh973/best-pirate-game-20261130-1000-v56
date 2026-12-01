// arc.js — the cannon arc. One dotted line of gold, hand-drawn in spirit:
// small gold dots along a quadratic curve, no solid stroke, no black balls
// (the black balls in the paintings are painted into the backgrounds).
// The arc bends with the heel — the higher the heel, the more the curve
// lifts — and it carries one small label pill on the curve itself.

import { COLORS, FONTS, pill } from './theme.js';
import { bend } from './wind.js';

const DOT_R = 4.5;
const DOT_GAP = 22;

/** Point on a quadratic bezier at t. */
export function quadPoint(p0, p1, p2, t) {
  const u = 1 - t;
  return [
    u * u * p0[0] + 2 * u * t * p1[0] + t * t * p2[0],
    u * u * p0[1] + 2 * u * t * p1[1] + t * t * p2[1],
  ];
}

/** The control point of the arc: lifted above the chord by the heel bend. */
export function arcControl(from, to, heelDeg) {
  const mx = (from[0] + to[0]) / 2;
  const my = (from[1] + to[1]) / 2;
  return [mx, my - 90 - bend(heelDeg)];
}

/**
 * Draw the dotted arc from `from` to `to` for a heel of `heelDeg`.
 * Returns the sampled points (for label placement). The arc is one line of
 * gold dots; a slightly larger ring marks the far end (the aim point).
 */
export function drawArc(ctx, from, to, heelDeg, opts = {}) {
  const ctrl = arcControl(from, to, heelDeg);
  const pts = [];
  const steps = 60;
  for (let i = 0; i <= steps; i++) pts.push(quadPoint(from, ctrl, to, i / steps));
  // Length along the polyline, for even dot spacing.
  let total = 0;
  const cum = [0];
  for (let i = 1; i < pts.length; i++) {
    total += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
    cum.push(total);
  }
  ctx.save();
  ctx.fillStyle = opts.dotColor ?? COLORS.goldSoft;
  ctx.strokeStyle = 'rgba(30, 18, 6, 0.5)';
  ctx.lineWidth = 1;
  let next = DOT_GAP / 2;
  for (let i = 0; i < pts.length; i++) {
    if (cum[i] >= next) {
      ctx.beginPath();
      ctx.arc(pts[i][0], pts[i][1], DOT_R, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      next += DOT_GAP;
    }
  }
  // Aim ring at the far end.
  const end = pts[pts.length - 1];
  ctx.beginPath();
  ctx.arc(end[0], end[1], 13, 0, Math.PI * 2);
  ctx.strokeStyle = COLORS.goldSoft;
  ctx.lineWidth = 2.5;
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(end[0], end[1], 4, 0, Math.PI * 2);
  ctx.fillStyle = COLORS.goldSoft;
  ctx.fill();
  ctx.restore();
  return pts;
}

/** A small label pill sitting on the arc at fraction t (lifted above it). */
export function arcLabel(ctx, pts, t, text, opts = {}) {
  const i = Math.max(0, Math.min(pts.length - 1, Math.round(t * (pts.length - 1))));
  const p = pts[i];
  const cx = p[0] + (opts.dx ?? 0);
  const y = p[1] - 34 + (opts.dy ?? 0);
  pill(ctx, cx, y, text, {
    size: opts.size ?? 15,
    height: 26,
    fill: opts.fill ?? COLORS.parchment,
    border: opts.border ?? COLORS.gold,
    color: opts.color ?? COLORS.ink,
  });
  return [cx, y];
}
