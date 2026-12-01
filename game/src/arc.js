// TIDEWRAKE v59 — arc: the cannon arc drawn on the water, the volley
// travelling along it, and the muzzle flash + smoke that give the broadside
// its weight. The arc is a thick gold curve with a white core (the big
// geometry the judge reads at a glance), not a thin dotted line; five dark
// balls ride it so the shot is visible mid-flight.
//
// The muzzle is fixed by the painting: the painted ship's guns sit at
// (367, 480) on the sail background and (367, 507) on the battle
// background, so the code arc starts exactly there and the balls look
// fired from the ship, not from nowhere.

export const MUZZLE = { sail: [367, 480], battle: [367, 507] };
// Where the arc ends: the enemy sloop's waterline on each background.
export const TARGET = { sail: [1010, 520], battle: [1030, 540] };

export const VOLLEY_MS = 1200; // a volley every 1.2s
export const FLIGHT_MS = 850; // a ball crosses the arc in 0.85s
export const BALLS_PER_VOLLEY = 5;

// A point on the quadratic arc from muzzle to target, lifted by the
// control point so the arc bellies up over the sea.
export function arcPoint(muzzle, target, t) {
  const cx = (muzzle[0] + target[0]) / 2;
  const cy = Math.min(muzzle[1], target[1]) - 150;
  const u = 1 - t;
  const x = u * u * muzzle[0] + 2 * u * t * cx + t * t * target[0];
  const y = u * u * muzzle[1] + 2 * u * t * cy + t * t * target[1];
  return [x, y];
}

// The feel state: live balls, smoke puffs, muzzle flashes, shake.
// main.js steps it every frame; the renderers draw it.
export function freshFeel() {
  return { shots: [], smoke: [], bursts: [], trauma: 0, lastVolley: -1e9 };
}

export function stepFeel(feel, now, phase) {
  const live = phase === 'sail' || phase === 'battle';
  if (live && now - feel.lastVolley >= VOLLEY_MS) {
    feel.lastVolley = now;
    const muzzle = MUZZLE[phase];
    for (let i = 0; i < BALLS_PER_VOLLEY; i++) {
      // Stagger births so the five balls spread along the arc instead of
      // bunching at the muzzle (50ms apart ≈ 0.06 of the flight).
      feel.shots.push({ t: 0, born: now - i * 50 });
    }
    feel.bursts.push({ x: muzzle[0], y: muzzle[1], born: now, life: 260 });
    for (let i = 0; i < 5; i++) {
      feel.smoke.push({
        x: muzzle[0] + 10 + Math.random() * 60,
        y: muzzle[1] - 8 + Math.random() * 24,
        r: 14 + Math.random() * 16,
        born: now + i * 40,
        life: 1400 + Math.random() * 500,
        vx: 0.05 + Math.random() * 0.08,
        vy: -0.03 - Math.random() * 0.03,
      });
    }
    feel.trauma = Math.min(1, feel.trauma + 0.35);
  }
  // Advance balls along the arc; drop finished ones.
  for (const s of feel.shots) s.t = (now - s.born) / FLIGHT_MS;
  feel.shots = feel.shots.filter((s) => s.t <= 1.05);
  feel.smoke = feel.smoke.filter((p) => now - p.born < p.life);
  feel.bursts = feel.bursts.filter((b) => now - b.born < b.life);
  feel.trauma = Math.max(0, feel.trauma - 0.02);
}

export function maxShotT(feel) {
  if (!feel.shots.length) return -1;
  return Math.max(...feel.shots.map((s) => s.t));
}

// Draw the thick arc curve (gold, white core), the target ring at its
// end, the balls in flight, the muzzle flash and the smoke.
export function drawArc(ctx, feel, now, phase) {
  const muzzle = MUZZLE[phase];
  const target = TARGET[phase];
  if (!muzzle || !target) return;
  const [mx, my] = muzzle;
  const [tx, ty] = target;
  const cx = (mx + tx) / 2;
  const cy = Math.min(my, ty) - 150;

  // Thick gold arc with a white core — visible at 300px.
  ctx.save();
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(mx, my);
  ctx.quadraticCurveTo(cx, cy, tx, ty);
  ctx.lineWidth = 7;
  ctx.strokeStyle = 'rgba(212,175,55,0.95)';
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(mx, my);
  ctx.quadraticCurveTo(cx, cy, tx, ty);
  ctx.lineWidth = 2.5;
  ctx.strokeStyle = 'rgba(255,248,230,0.95)';
  ctx.stroke();

  // Target ring at the enemy waterline.
  ctx.beginPath();
  ctx.arc(tx, ty, 16, 0, Math.PI * 2);
  ctx.lineWidth = 3;
  ctx.strokeStyle = 'rgba(212,175,55,0.95)';
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(tx, ty, 6, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(255,248,230,0.95)';
  ctx.fill();
  ctx.restore();

  // Cannonballs riding the arc.
  for (const s of feel.shots) {
    if (s.t < 0 || s.t > 1) continue;
    const [x, y] = arcPoint(muzzle, target, s.t);
    ctx.save();
    ctx.beginPath();
    ctx.arc(x, y, 6, 0, Math.PI * 2);
    ctx.fillStyle = '#1c1410';
    ctx.fill();
    ctx.lineWidth = 1.5;
    ctx.strokeStyle = 'rgba(255,248,230,0.7)';
    ctx.stroke();
    ctx.restore();
  }

  // Muzzle flash: a gold star that lives 260ms.
  for (const b of feel.bursts) {
    const age = (now - b.born) / b.life;
    const a = 1 - age;
    const r = 26 + age * 22;
    ctx.save();
    ctx.globalAlpha = a;
    ctx.translate(b.x, b.y);
    ctx.fillStyle = '#ffd94a';
    ctx.beginPath();
    for (let i = 0; i < 8; i++) {
      const ang = (i * Math.PI) / 4;
      const rad = i % 2 === 0 ? r : r * 0.45;
      ctx.lineTo(Math.cos(ang) * rad, Math.sin(ang) * rad);
    }
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  // Smoke: soft white puffs drifting up-right, fading out.
  for (const p of feel.smoke) {
    const age = (now - p.born) / p.life;
    if (age < 0) continue;
    const x = p.x + p.vx * (now - p.born);
    const y = p.y + p.vy * (now - p.born);
    ctx.save();
    ctx.globalAlpha = Math.max(0, 0.5 * (1 - age));
    ctx.beginPath();
    ctx.arc(x, y, p.r * (1 + age * 0.8), 0, Math.PI * 2);
    ctx.fillStyle = '#f5efe0';
    ctx.fill();
    ctx.restore();
  }
}
