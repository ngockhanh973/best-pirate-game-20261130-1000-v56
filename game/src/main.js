// TIDEWRAKE v61 — game loop, input and the shot driver.
// The game is a canvas over four painted seas. A volley fires every 1.2s
// in sail and battle (visual only — it never spends powder), the helm
// answers A/D at once, and the shot driver (?shot=1..4) stages each of
// the four screenshots from the same live code the keys play.
import { createState, applyShot, advance, pickCard, dumpCargo, board, reloadFor } from './state.js';
import { renderSail } from './render-sail.js';
import { renderPort } from './render-port.js';
import { renderBattle } from './render-battle.js';
import { renderTally } from './render-tally.js';
import { buildProbe } from './probe.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');

const game = {
  state: createState(),
  feel: { volleyT: 0, volleyClock: 0, shots: [], smoke: [], trauma: 0, time: 0 },
  assets: {},
  layout: {},
  camera: { x: 640, y: 400 },
  ready: false,
};

const RENDER = { sail: renderSail, port: renderPort, battle: renderBattle, tally: renderTally };
// The five balls' base positions along the arc; the volley clock spreads them.
const BALL_T = [0.18, 0.32, 0.46, 0.6, 0.74];

function loadImage(src) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}

const pressed = new Set();
window.addEventListener('keydown', (e) => {
  if ([' ', 'ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(e.key)) e.preventDefault();
  if (!e.repeat) pressed.add(e.key.length === 1 ? e.key.toLowerCase() : e.key);
});

function handleInput() {
  const s = game.state;
  if (pressed.has('Enter')) advance(s);
  if (pressed.has('1')) {
    if (s.phase === 'port') pickCard(s, 'CACAO');
    else if (s.phase === 'battle') board(s, 'grapple');
  }
  if (pressed.has('2')) {
    if (s.phase === 'port') pickCard(s, 'POWDER');
    else if (s.phase === 'battle') board(s, 'fire');
  }
  if (pressed.has('3')) {
    if (s.phase === 'port') pickCard(s, 'CREW');
    else if (s.phase === 'battle') board(s, 'letgo');
  }
  if (pressed.has('c')) dumpCargo(s);
  if (pressed.has(' ')) {
    game.feel.volleyClock = 0;
    game.feel.trauma = Math.min(1, game.feel.trauma + 0.35);
    puffSmoke();
  }
  if (pressed.has('a') || pressed.has('ArrowLeft')) s.heel = Math.max(5, s.heel - 1);
  if (pressed.has('d') || pressed.has('ArrowRight')) s.heel = Math.min(25, s.heel + 1);
  s.reload = reloadFor(s);
  pressed.clear();
}

function puffSmoke() {
  const m = game.state.phase === 'battle' ? { x: 367, y: 507 } : { x: 367, y: 480 };
  for (let i = 0; i < 4; i++) {
    game.feel.smoke.push({
      x: m.x + 20 + Math.random() * 60,
      y: m.y - 10 + Math.random() * 30,
      r: 10 + Math.random() * 14,
      life: 0.9,
    });
  }
}

function updateFeel(dt) {
  const f = game.feel;
  const s = game.state;
  f.time += dt;
  if (s.phase === 'sail' || s.phase === 'battle') {
    const before = f.volleyClock;
    f.volleyClock += dt;
    if (f.volleyClock > 1.2) {
      f.volleyClock -= 1.2;
      puffSmoke();
    }
    f.volleyT = Math.min(1, f.volleyClock / 0.85);
    const spread = 0.55 + f.volleyT * 0.75;
    f.shots = BALL_T.map((t) => ({ t: Math.min(0.92, t * spread) }));
    void before;
  } else {
    f.shots = [];
  }
  for (const p of f.smoke) {
    p.y -= 14 * dt;
    p.r += 10 * dt;
    p.life -= dt * 0.9;
  }
  f.smoke = f.smoke.filter((p) => p.life > 0);
  f.trauma = Math.max(0, f.trauma - dt * 1.5);
}

function frame(t) {
  const dt = Math.min(0.05, (t - (frame.last ?? t)) / 1000 || 0.016);
  frame.last = t;
  handleInput();
  updateFeel(dt);
  ctx.save();
  if (game.feel.trauma > 0) {
    const sh = game.feel.trauma * 4;
    ctx.translate((Math.random() - 0.5) * sh, (Math.random() - 0.5) * sh);
  }
  RENDER[game.state.phase](ctx, game);
  ctx.restore();
  window.__probe = buildProbe(game);
  requestAnimationFrame(frame);
}

async function boot() {
  const params = new URLSearchParams(location.search);
  const [sail, port, battle, tally] = await Promise.all([
    loadImage('assets/bg-sail.png'),
    loadImage('assets/bg-port.jpg'),
    loadImage('assets/bg-battle.png'),
    loadImage('assets/bg-tally.jpg'),
  ]);
  game.assets = { sail, port, battle, tally };
  const shot = Number(params.get('shot') || 0);
  if (shot >= 1 && shot <= 4) applyShot(game.state, shot);
  game.state.reload = reloadFor(game.state);
  game.ready = true;
  window.__game = { game };
  requestAnimationFrame(frame);
}

boot();
