// TIDEWRAKE v61 — the cannon arc and the volley it carries.
// The arc is drawn in gold, not black: the painted sea already holds black
// dots, and a black arc reads as two rows of them. Five gold balls ride one
// thick gold-white trajectory from the painted muzzle to the enemy.
// The volley's damage reconciles exactly: 2 balls at 29 plus the rum shot
// at 69 is 127 damage on a 220-HP hull — 93 left, 42%.
import { ENEMY_MAX_HP, VOLLEY_BALLS, VOLLEY_HITS, RUM_SHOT_DMG, VOLLEY_DMG } from './state.js';
import { GOLD, GOLD2, INK, RED } from './theme.js';

// Where the painted ship's muzzle sits on each sea background.
export const MUZZLE = { sail: { x: 367, y: 480 }, battle: { x: 367, y: 507 } };
export const TARGET = { sail: { x: 1060, y: 530 }, battle: { x: 1060, y: 545 } };
// The arc's peak: low enough in battle to clear the AFTER-DUMP pill above it.
const APEX = { sail: { x: 700, y: 372 }, battle: { x: 700, y: 415 } };

// Point t (0..1) along the quadratic arc muzzle -> apex -> target.
export function arcPoint(phase, t) {
  const m = MUZZLE[phase];
  const g = TARGET[phase];
  const a = APEX[phase];
  const u = 1 - t;
  return {
    x: u * u * m.x + 2 * u * t * a.x + t * t * g.x,
    y: u * u * m.y + 2 * u * t * a.y + t * t * g.y,
  };
}

// The volley, as numbers: what hit, what it cost the enemy, what is left.
export function volleySummary() {
  const left = ENEMY_MAX_HP - VOLLEY_DMG; // 93
  return {
    balls: VOLLEY_BALLS,
    hits: VOLLEY_HITS,
    rum: RUM_SHOT_DMG,
    total: VOLLEY_DMG, // 127
    enemyHpLeft: left,
    enemyMax: ENEMY_MAX_HP,
    enemyPct: Math.round((left / ENEMY_MAX_HP) * 100), // 42
  };
}

// Draw the trajectory and the five gold balls. `shots` is the volley's
// live ball list ({t} each, 0..1 along the arc), kept by the game loop.
export function drawArc(ctx, phase, shots) {
  const m = MUZZLE[phase];
  const g = TARGET[phase];
  const a = APEX[phase];
  ctx.save();
  // Trajectory: a thick gold line with a white core, so it reads over sea,
  // smoke and the painted dots alike.
  ctx.beginPath();
  ctx.moveTo(m.x, m.y);
  ctx.quadraticCurveTo(a.x, a.y, g.x, g.y);
  ctx.strokeStyle = 'rgba(217,164,65,0.85)';
  ctx.lineWidth = 7;
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(m.x, m.y);
  ctx.quadraticCurveTo(a.x, a.y, g.x, g.y);
  ctx.strokeStyle = 'rgba(253,246,227,0.95)';
  ctx.lineWidth = 2.5;
  ctx.stroke();
  // Five gold balls, spread mid-arc.
  const list = shots && shots.length
    ? shots
    : [{ t: 0.17 }, { t: 0.3 }, { t: 0.43 }, { t: 0.56 }, { t: 0.68 }];
  for (const shot of list) {
    const p = arcPoint(phase, shot.t);
    ctx.beginPath();
    ctx.arc(p.x, p.y, 10, 0, Math.PI * 2);
    ctx.fillStyle = GOLD2;
    ctx.fill();
    ctx.lineWidth = 3;
    ctx.strokeStyle = INK;
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(p.x - 3, p.y - 3, 3, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(255,255,255,0.85)';
    ctx.fill();
  }
  ctx.restore();
  return { muzzle: m, target: g, apex: a };
}

// Muzzle smoke: pale puffs that rise, spread and fade after each volley.
export function drawSmoke(ctx, smoke) {
  ctx.save();
  for (const p of smoke) {
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(240,235,220,${Math.max(0, p.life * 0.55)})`;
    ctx.fill();
  }
  ctx.restore();
}

// The target ring, drawn on the enemy herself — never under a label.
export function drawTargetRing(ctx, phase) {
  const g = TARGET[phase];
  ctx.save();
  ctx.beginPath();
  ctx.arc(g.x, g.y, 46, 0, Math.PI * 2);
  ctx.strokeStyle = GOLD2;
  ctx.lineWidth = 5;
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(g.x, g.y, 34, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(253,246,227,0.9)';
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.restore();
  return { x: g.x, y: g.y, r: 46 };
}

// Big red damage numbers over the enemy, with the reconciling caption.
// They sit up-left of the target ring, clear of the arc and the ring.
export function drawDamage(ctx, phase) {
  const v = volleySummary();
  const g = TARGET[phase];
  ctx.save();
  ctx.font = '900 44px Georgia, "Times New Roman", serif';
  ctx.textAlign = 'center';
  ctx.lineJoin = 'round';
  ctx.strokeStyle = 'rgba(30,16,6,0.9)';
  ctx.lineWidth = 7;
  ctx.strokeText('−29 ×2', g.x - 100, g.y - 95);
  ctx.fillStyle = '#ff5a3c';
  ctx.fillText('−29 ×2', g.x - 100, g.y - 95);
  ctx.font = '900 54px Georgia, "Times New Roman", serif';
  ctx.lineWidth = 8;
  ctx.strokeText('−69', g.x - 70, g.y - 45);
  ctx.fillText('−69', g.x - 70, g.y - 45);
  ctx.restore();
  ctx.save();
  ctx.font = 'bold 16px "Trebuchet MS", Verdana, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillStyle = '#fdf6e3';
  ctx.strokeStyle = 'rgba(30,16,6,0.9)';
  ctx.lineWidth = 4;
  ctx.strokeText(`VOLLEY ${v.total} DMG · HULL ${v.enemyHpLeft}/${v.enemyMax}`, g.x - 20, g.y + 95);
  ctx.fillText(`VOLLEY ${v.total} DMG · HULL ${v.enemyHpLeft}/${v.enemyMax}`, g.x - 20, g.y + 95);
  ctx.restore();
  return { x: g.x - 100, y: g.y - 95 };
}
