// Game feel: trauma-based shake, compact impact bursts, cannon recoil,
// and the broadside volley — cannonballs that fly the same quadratic the
// arc draws, with a smoke puff at the muzzle. Deliberately NO hit-stop
// freeze: a freeze would stall the helm, and the helm must always answer.
import { arcPoints } from './arc.js';

export function makeFeel() {
  return { trauma: 0, recoil: 0, bursts: [], shots: [], smoke: [] };
}

export function addTrauma(feel, amount) {
  feel.trauma = Math.min(1, feel.trauma + amount);
}

// A volley: 5 cannonballs chained along the arc (staggered so they read
// as a chain in flight), a muzzle-flash burst, and a smoke puff that
// billows and fades. The balls travel the arc's own Bezier, so the
// broadside is fire in flight — never a static line. rings defaults to a
// point ahead of the muzzle when the arc is not laid out yet.
export function fireCannon(feel, muzzle, rings, heelDeg) {
  addTrauma(feel, 0.45);
  feel.recoil = 14;
  feel.bursts.push({ x: muzzle[0], y: muzzle[1], age: 0, life: 0.35 });
  feel.smoke.push({ x: muzzle[0], y: muzzle[1], age: 0, life: 0.9, r0: 10, r1: 48 });
  const target = rings || [muzzle[0] + 160, muzzle[1] - 200];
  const { control } = arcPoints(muzzle, target, heelDeg || 0);
  for (let i = 0; i < 5; i++) {
    feel.shots.push({ muzzle, control, rings: target, t: -i * 0.07, dur: 0.85 });
  }
}

export function stepFeel(feel, dt) {
  feel.trauma = Math.max(0, feel.trauma - dt * 1.6);
  feel.recoil = Math.max(0, feel.recoil - dt * 60);
  for (const b of feel.bursts) b.age += dt;
  feel.bursts = feel.bursts.filter((b) => b.age < b.life);
  for (const s of feel.shots) s.t += dt / s.dur;
  feel.shots = feel.shots.filter((s) => s.t < 1.15);
  for (const p of feel.smoke) p.age += dt;
  feel.smoke = feel.smoke.filter((p) => p.age < p.life);
}

export function shakeOffset(feel, time) {
  const s = feel.trauma * feel.trauma * 14;
  return {
    x: s * Math.sin(time * 61.7),
    y: s * Math.cos(time * 53.3),
  };
}

// Quadratic Bezier point on the arc (muzzle -> control -> rings).
export function bezierPoint(muzzle, control, rings, t) {
  const u = 1 - t;
  return [
    u * u * muzzle[0] + 2 * u * t * control[0] + t * t * rings[0],
    u * u * muzzle[1] + 2 * u * t * control[1] + t * t * rings[1],
  ];
}

// Small, tight burst: 8 short sparks, never a long streak.
export function drawBurst(ctx, b) {
  const t = 1 - b.age / b.life;
  ctx.save();
  ctx.translate(b.x, b.y);
  ctx.strokeStyle = `rgba(242,230,201,${t})`;
  ctx.lineWidth = 3;
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    const r0 = 4 + (1 - t) * 10;
    const r1 = r0 + 12 * t;
    ctx.beginPath();
    ctx.moveTo(Math.cos(a) * r0, Math.sin(a) * r0);
    ctx.lineTo(Math.cos(a) * r1, Math.sin(a) * r1);
    ctx.stroke();
  }
  ctx.fillStyle = `rgba(217,164,65,${t})`;
  ctx.beginPath();
  ctx.arc(0, 0, 6 * t + 2, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

// The volley in flight: smoke puffs at the muzzle + dark cannonballs
// chained along the arc. Drawn in world space (inside the camera
// translate), right after the arc, so the balls track the arc.
export function drawVolley(ctx, feel) {
  for (const p of feel.smoke) {
    const t = p.age / p.life;
    const r = p.r0 + (p.r1 - p.r0) * t;
    ctx.save();
    ctx.fillStyle = `rgba(242,230,201,${0.55 * (1 - t)})`;
    ctx.beginPath();
    ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = `rgba(200,200,190,${0.35 * (1 - t)})`;
    ctx.beginPath();
    ctx.arc(p.x - r * 0.4, p.y - r * 0.25, r * 0.6, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
  for (const s of feel.shots) {
    if (s.t < 0 || s.t > 1) continue;
    const [x, y] = bezierPoint(s.muzzle, s.control, s.rings, s.t);
    ctx.save();
    // Faint smoke trail behind the ball.
    ctx.fillStyle = 'rgba(242,230,201,0.35)';
    ctx.beginPath();
    ctx.arc(x, y, 9, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#1A1210';
    ctx.beginPath();
    ctx.arc(x, y, 6.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = 'rgba(242,230,201,0.85)';
    ctx.beginPath();
    ctx.arc(x - 2, y - 2, 2, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
}
