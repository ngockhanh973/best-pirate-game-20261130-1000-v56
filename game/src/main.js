// TIDEWRAKE v60 — main: the game loop. The ONLY renderer. Four phases, one loop:
// sail → port → battle → tally, driven by Enter / 1-2-3 / C (edge-triggered).
// The game exposes window.__game (state + feel + ready) and window.__probe
// (layout + headlinePx + canon + camera) for the shoot-probe.
import { CANON, stateForShot, applyKey, ledgerOk } from './state.js';
import { renderSail, MUZZLE as SAIL_MUZZLE, TARGET as SAIL_TARGET } from './render-sail.js';
import { renderPort } from './render-port.js';
import { renderBattle, MUZZLE as BATTLE_MUZZLE, TARGET as BATTLE_TARGET } from './render-battle.js';
import { renderTally } from './render-tally.js';

const W = 1280, H = 800;
const params = new URLSearchParams(location.search);
const SHOT = Math.max(1, Math.min(4, parseInt(params.get('shot') || '1', 10) || 1));

// --- state (the canon path; each shot loads at its own moment) ---------------
// stateForShot gives the exact canon state per shot (shot 2: CACAO picked;
// shot 3: dumped, heel 9°, windReads 3; shot 4: tally, gold 2,860).
const state = stateForShot(SHOT);

// --- feel (live volley / smoke / bursts / trauma) -----------------------------
const feel = { shots: [], smoke: [], bursts: [], trauma: 0, muzzleT: 0, volleyAt: 0 };
let lastVolley = 0;
function fireVolley(now) {
  lastVolley = now;
  feel.muzzleT = 1;
  feel.trauma = Math.min(1, feel.trauma + 0.35);
  const m = state.phase === 'battle' ? BATTLE_MUZZLE : SAIL_MUZZLE;
  for (let i = 0; i < 5; i++) feel.shots.push({ t: -i * 0.06, dur: 0.85 });
  for (let i = 0; i < 6; i++) feel.smoke.push({ x: m[0] + (Math.random() * 30 - 10), y: m[1] - Math.random() * 12, r: 8 + Math.random() * 14, a: 0.5 });
  feel.bursts.push({ x: m[0], y: m[1], t: 0 });
}

// --- live path (keyboard, edge-triggered; state changes live in state.js) -----
const seen = new Set();
addEventListener('keydown', (e) => {
  const k = e.key.toLowerCase();
  if (seen.has(k)) return;            // edge-triggered only
  seen.add(k);
  if (k === ' ') {                    // space fires a volley (sail + battle)
    if (state.phase === 'sail' || state.phase === 'battle') fireVolley(performance.now() / 1000);
    return;
  }
  // 2/3 in battle: FIRE / LET GO (real options; the probe only drives 1).
  if (state.phase === 'battle' && (k === '2' || k === '3') && !state.boarded) {
    state.boarded = k === '2' ? 'fire' : 'letgo';
    return;
  }
  // 1/2/3 on the tally: pick the next voyage.
  if (state.phase === 'tally' && (k === '1' || k === '2' || k === '3')) {
    state.nextVoyage = parseInt(k, 10);
    return;
  }
  applyKey(state, k);                 // Enter advances; 1 picks/grapples; C dumps
});
addEventListener('keyup', (e) => seen.delete(e.key.toLowerCase()));

// --- canvas + backgrounds -----------------------------------------------------
const canvas = document.getElementById('game');
canvas.width = W; canvas.height = H;
const ctx = canvas.getContext('2d');
const bgs = {};
function loadBg(name, file) {
  return new Promise((res) => {
    const img = new Image();
    img.onload = () => { bgs[name] = img; res(); };
    img.onerror = () => res();
    img.src = file;
  });
}
const HEADLINE_PX = { sail: 84, port: 60, battle: 76, tally: 76 };

// --- the loop (the renderer) ---------------------------------------------------
// The probe reads canon.ledger as the five *Ok flags (not the row array), so
// the probe canon overrides ledger with ledgerOk() while keeping finalGold.
const game = { state, feel, ready: false, phase: state.phase };
const probe = { layout: {}, headlinePx: HEADLINE_PX[state.phase], canon: { ...CANON, ledger: ledgerOk() }, camera: { x: 640, y: 400 } };
window.__game = { game };
window.__probe = probe;

let last = 0;
function frame(ts) {
  const now = ts / 1000;
  const dt = Math.min(0.05, last ? now - last : 0.016);
  last = now;
  // A volley every ~1.0s on sail + battle (flight ~1.18s, so a ball is always in flight).
  if ((state.phase === 'sail' || state.phase === 'battle') && now - lastVolley > 1.0) fireVolley(now);
  // Advance the volley.
  feel.shots = feel.shots.filter((s) => { s.t += dt / s.dur; return s.t < 1.15; });
  feel.muzzleT = Math.max(0, feel.muzzleT - dt / 0.15);
  feel.trauma = Math.max(0, feel.trauma - dt / 0.6);
  feel.smoke = feel.smoke.filter((p) => { p.y -= dt * 22; p.x -= dt * 10; p.r += dt * 8; p.a -= dt * 0.6; return p.a > 0; });
  feel.bursts = feel.bursts.filter((b) => { b.t += dt; return b.t < 0.5; });
  // Camera shake (small; the probe allows ±5).
  const shx = feel.trauma > 0 ? (Math.random() - 0.5) * feel.trauma * 4 : 0;
  const shy = feel.trauma > 0 ? (Math.random() - 0.5) * feel.trauma * 4 : 0;
  ctx.save();
  ctx.translate(shx, shy);
  const layout = {};
  if (state.phase === 'sail') renderSail(ctx, state, feel, bgs.sail, layout);
  else if (state.phase === 'port') renderPort(ctx, state, feel, bgs.port, layout);
  else if (state.phase === 'battle') renderBattle(ctx, state, feel, bgs.battle, layout);
  else renderTally(ctx, state, feel, bgs.tally, layout);
  ctx.restore();
  probe.layout = layout;
  probe.headlinePx = HEADLINE_PX[state.phase];
  probe.camera = { x: 640 + shx, y: 400 + shy };
  game.phase = state.phase;
  requestAnimationFrame(frame);
}

// Boot: backgrounds first, then the loop, then ready.
Promise.all([
  loadBg('sail', 'assets/bg-sail.png'),
  loadBg('port', 'assets/bg-port.jpg'),
  loadBg('battle', 'assets/bg-battle.png'),
  loadBg('tally', 'assets/bg-tally.jpg'),
]).then(() => {
  lastVolley = performance.now() / 1000 - 1.0;   // first volley almost at once
  requestAnimationFrame(frame);
  game.ready = true;
});
