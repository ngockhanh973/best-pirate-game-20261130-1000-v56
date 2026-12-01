// TIDEWRAKE v60 — arc: the cannon arc drawn on the water.
// v60: thicker chain (INKWAKE's golden chain / quick-lark's fat red dots) —
// balls radius 8, dotted spine 3px, so the arc reads at 300px.
import { T } from './theme.js';

// Quadratic arc from muzzle to target, bent by heel (the wind bends the shot).
// Returns the sampled points so the renderer can place the target ring + label.
export function arcPoints(muzzle, target, heelDeg) {
  const [mx, my] = muzzle, [tx, ty] = target;
  const bend = heelDeg * 2.2; // heel bends the arc upward
  const cx = (mx + tx) / 2, cy = Math.min(my, ty) - 120 - bend;
  const pts = [];
  for (let i = 0; i <= 24; i++) {
    const t = i / 24;
    const x = (1 - t) * (1 - t) * mx + 2 * (1 - t) * t * cx + t * t * tx;
    const y = (1 - t) * (1 - t) * my + 2 * (1 - t) * t * cy + t * t * ty;
    pts.push([x, y]);
  }
  return pts;
}

export function drawArc(ctx, muzzle, target, heelDeg, opts = {}) {
  const { balls = 5, ballR = 8, dotColor = '#ffe9a8', ballColor = '#1c1c1c', ringColor = T.gold } = opts;
  const pts = arcPoints(muzzle, target, heelDeg);
  // Dotted spine.
  ctx.save();
  ctx.strokeStyle = dotColor; ctx.lineWidth = 3; ctx.setLineDash([2, 14]); ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]);
  for (const [x, y] of pts) ctx.lineTo(x, y);
  ctx.stroke(); ctx.setLineDash([]);
  // Cannonballs: big black balls with a gold rim, spread along the chain.
  for (let i = 1; i <= balls; i++) {
    const p = pts[Math.floor((i / (balls + 1)) * (pts.length - 1))];
    ctx.beginPath(); ctx.arc(p[0], p[1], ballR, 0, Math.PI * 2);
    ctx.fillStyle = ballColor; ctx.fill();
    ctx.strokeStyle = ringColor; ctx.lineWidth = 2; ctx.stroke();
    ctx.beginPath(); ctx.arc(p[0] - 2.5, p[1] - 2.5, ballR * 0.32, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(255,255,255,0.85)'; ctx.fill();
  }
  // Target ring on the enemy.
  const [tx, ty] = target;
  ctx.beginPath(); ctx.arc(tx, ty, 26, 0, Math.PI * 2);
  ctx.strokeStyle = ringColor; ctx.lineWidth = 3; ctx.stroke();
  ctx.beginPath(); ctx.arc(tx, ty, 34, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(245,185,66,0.55)'; ctx.lineWidth = 1.5; ctx.stroke();
  ctx.restore();
  return pts;
}

// Muzzle flash + smoke puff at the muzzle (drawn by the renderer each volley).
export function drawMuzzle(ctx, x, y, t) {
  const a = Math.max(0, 1 - t);
  ctx.save();
  ctx.globalAlpha = a;
  ctx.fillStyle = '#fff3c4';
  ctx.beginPath(); ctx.arc(x, y, 26 + 10 * (1 - a), 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#ffb52e';
  ctx.beginPath(); ctx.arc(x, y, 14 + 6 * (1 - a), 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}
