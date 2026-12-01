// arc.js — the cannon arc, drawn as a HAND-DRAWN dotted route line.
// kiencx's trajectories are dotted routes on a chart, not flat vector
// arcs with black iron balls. A solid gold curve with black balls reads as
// a diagram pasted on a painting; a dotted line reads as a captain's inked
// course. So the arc is ONE dotted line (round gold dots, hand-drawn
// spacing) from the painted muzzle ACROSS to the target — never vertical,
// never two arcs. The volley's balls ride it as slightly larger gold dots
// in the same dotted language (never black iron). The rings mark the aim
// point: over the sun in the sail (the heel bends it and it MISSES), on
// the enemy in the battle (it HITS).

export function arcControl(muzzle, target, lift) {
  const mx = (muzzle[0] + target[0]) / 2;
  const my = Math.min(muzzle[1], target[1]) - lift;
  return [mx, my];
}

// The Bezier point at parameter t (0 = muzzle, 1 = target).
export function arcPoint(muzzle, control, target, t) {
  const u = 1 - t;
  return [
    u * u * muzzle[0] + 2 * u * t * control[0] + t * t * target[0],
    u * u * muzzle[1] + 2 * u * t * control[1] + t * t * target[1],
  ];
}

// The target rings: two thin concentric circles at the arc's end (the aim
// point). Subtle — the enemy (battle) or the sun (sail) is the real mark.
export function drawRings(ctx, target, color = '#F2C14E') {
  ctx.save();
  ctx.strokeStyle = color;
  ctx.lineWidth = 2.5;
  ctx.globalAlpha = 0.85;
  ctx.beginPath();
  ctx.arc(target[0], target[1], 26, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(target[0], target[1], 12, 0, Math.PI * 2);
  ctx.stroke();
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(target[0], target[1], 4, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

// Draw ONE dotted arc: the hand-drawn route, the rings, and the balls as
// gold dots riding it. `balls` are the feel shots ({t}); only t >= 0 are
// out of the barrel. Returns the curve for the probe.
export function drawArc(ctx, muzzle, target, lift, balls, opts = {}) {
  const control = arcControl(muzzle, target, lift);
  const color = opts.color || '#E8C25A';
  ctx.save();
  // The dotted route: round gold dots, hand-drawn spacing — a captain's
  // inked course, not a vector curve. Dash [1, 14] + round caps = dots.
  ctx.strokeStyle = color;
  ctx.lineWidth = 7;
  ctx.lineCap = 'round';
  ctx.setLineDash([1, 14]);
  ctx.beginPath();
  ctx.moveTo(muzzle[0], muzzle[1]);
  ctx.quadraticCurveTo(control[0], control[1], target[0], target[1]);
  ctx.stroke();
  ctx.setLineDash([]);
  // The rings at the end.
  drawRings(ctx, target, opts.ringColor || color);
  // The balls: gold dots in the same dotted language (never black iron),
  // spread along the arc by their t — the volley IS the dotted line.
  for (const b of balls) {
    if (b.t < 0 || b.t > 1) continue;
    const [bx, by] = arcPoint(muzzle, control, target, b.t);
    ctx.fillStyle = '#F2C14E';
    ctx.beginPath();
    ctx.arc(bx, by, 6, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = 'rgba(245, 233, 200, 0.9)';
    ctx.lineWidth = 1.5;
    ctx.stroke();
  }
  ctx.restore();
  return { muzzle, control, target };
}

// The sail's arc: from the painted muzzle ACROSS to the rings over the sun.
// Horizontal run 353, rise 150 — a diagonal broadside, never vertical.
// The heel bends it, so it misses (the pill says so).
export const SAIL_ARC = {
  muzzle: [367, 480],
  target: [720, 330],
  lift: 150,
};

// The battle's arc: ONE dotted arc, the fired shot, from the painted
// muzzle ACROSS to the enemy's hull. Horizontal run ~680, nearly level.
export const BATTLE_ARC = {
  muzzle: [367, 507],
  target: [1052, 548],
  lift: 130,
};
