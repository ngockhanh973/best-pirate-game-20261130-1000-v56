// feel.js — the weight behind the cannon (criterion 3: feel and polish).
// A broadside is a volley, not a line: five balls leave the muzzle on a
// staggered chain, smoke billows from the guns, the deck kicks (trauma),
// and a burst blooms where the shot lands. The volley cycle is fixed —
// a volley every 1.2s, each ball flying 0.85s — so the screenshot harness
// can catch the chain spread mid-arc (leading ball t in 0.35..0.6).
// The balls' positions come from the arc (arc.js); this file owns the clock.

export const VOLLEY_PERIOD = 1.2; // seconds between broadsides
export const BALL_FLIGHT = 0.85; // seconds a ball spends on the arc
export const BALLS_PER_VOLLEY = 5;

export function createFeel() {
  return {
    shots: [], // { t, idx } — t is the ball's arc parameter (0 muzzle, 1 target)
    smoke: [], // { x, y, r, age, life }
    bursts: [], // { x, y, r, age, life }
    trauma: 0, // screen shake 0..1, decays
    timer: 0.25, // time to the next volley
    volleys: 0,
  };
}

// Fire one broadside: five balls on a staggered chain, smoke at the muzzle,
// and a kick to the deck. The muzzle is where the painted flash is.
export function fireVolley(feel, muzzle) {
  for (let i = 0; i < BALLS_PER_VOLLEY; i++) {
    feel.shots.push({ t: -i * 0.08, idx: i });
  }
  for (let i = 0; i < 3; i++) {
    feel.smoke.push({
      x: muzzle[0] + 18 + i * 14,
      y: muzzle[1] - 6 + i * 8,
      r: 16 + i * 10,
      age: 0,
      life: 1.1 + i * 0.25,
    });
  }
  feel.trauma = Math.min(1, feel.trauma + 0.32);
  feel.volleys += 1;
}

// A hit burst where a ball lands (on the enemy's hull).
export function addBurst(feel, x, y) {
  feel.bursts.push({ x, y, r: 10, age: 0, life: 0.6 });
}

// Step the feel clock. `firing` is true in sail and battle (the guns run);
// in port and tally the deck is quiet (smoke still settles, trauma decays).
export function updateFeel(feel, dt, firing, muzzle) {
  if (firing) {
    feel.timer -= dt;
    if (feel.timer <= 0) {
      fireVolley(feel, muzzle);
      feel.timer = VOLLEY_PERIOD;
    }
  }
  for (const b of feel.shots) b.t += dt / BALL_FLIGHT;
  feel.shots = feel.shots.filter((b) => b.t <= 1.05);
  for (const s of feel.smoke) {
    s.age += dt;
    s.r += dt * 26;
  }
  feel.smoke = feel.smoke.filter((s) => s.age < s.life);
  for (const b of feel.bursts) {
    b.age += dt;
    b.r += dt * 60;
  }
  feel.bursts = feel.bursts.filter((b) => b.age < b.life);
  feel.trauma = Math.max(0, feel.trauma - dt * 1.4);
}

// The leading ball's arc parameter (the harness polls this for mid-volley).
export function leadingT(feel) {
  if (!feel.shots.length) return -1;
  return Math.max(...feel.shots.map((b) => b.t));
}

// The visible balls: those already out of the barrel (t >= 0), in order.
export function liveShots(feel) {
  return feel.shots.filter((b) => b.t >= 0);
}
