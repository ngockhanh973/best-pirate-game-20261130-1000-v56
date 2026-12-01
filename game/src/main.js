// TIDEWRAKE main: boot the game, run the loop, take the keys, keep the arc
// alive. A volley fires every 1.2 s and flies 0.85 s, five balls staggered
// along the arc, so a screenshot always catches shot mid-flight. The game
// reports itself on window.__game and window.__probe for the probe.

import { createState, enterPort, pickCard, enterBattle, dumpCargo, board, enterTally, stageShot } from './state.js';
import { renderSail } from './render-sail.js';
import { renderPort } from './render-port.js';
import { renderBattle } from './render-battle.js';
import { renderTally } from './render-tally.js';
import { buildProbe } from './probe.js';

const W = 1280;
const H = 800;
const VOLLEY_EVERY = 1.2;
const VOLLEY_FLIGHT = 0.85;

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');

const game = {
  state: createState(),
  feel: { shots: [], smoke: [], trauma: 0 },
  layout: {},
  images: {},
  ready: false,
  staged: 0,
  volleyTimer: 0,
  pressed: new Set(),
};

const BG = {
  sail: 'assets/bg-sail.png',
  port: 'assets/bg-port.jpg',
  battle: 'assets/bg-battle.png',
  tally: 'assets/bg-tally.jpg',
};
let loaded = 0;
const total = Object.keys(BG).length;
for (const [key, src] of Object.entries(BG)) {
  const img = new Image();
  img.onload = () => { game.images[key] = img; loaded += 1; };
  img.onerror = () => { loaded += 1; };
  img.src = src;
}

// Stage a screenshot shot from the URL (?shot=1..4).
const params = new URLSearchParams(location.search);
const shot = Number(params.get('shot') || 0);
if (shot >= 1 && shot <= 4) {
  game.staged = shot;
  stageShot(game.state, shot);
}

// Input is edge-triggered: a press lives one frame, then it is cleared.
addEventListener('keydown', (e) => {
  const k = e.key === ' ' ? ' ' : e.key.toLowerCase();
  if (k === 'enter' || k === ' ' || k === 'c' || k === '1' || k === '2' || k === '3') {
    game.pressed.add(k);
    e.preventDefault();
  }
});

function fireVolley() {
  const s = game.state;
  if (s.phase !== 'sail' && s.phase !== 'battle') return;
  for (let i = 0; i < 5; i += 1) {
    game.feel.shots.push({ t: i * 0.08 });
  }
}

function handleInput() {
  const s = game.state;
  if (game.pressed.has('enter')) {
    if (s.phase === 'sail') enterPort(s);
    else if (s.phase === 'port') enterBattle(s);
    else if (s.phase === 'battle') enterTally(s);
  }
  if (game.pressed.has('1') || game.pressed.has('2') || game.pressed.has('3')) {
    const n = game.pressed.has('1') ? 1 : game.pressed.has('2') ? 2 : 3;
    if (s.phase === 'port') pickCard(s, n);
    else if (s.phase === 'battle') board(s, n);
  }
  if (game.pressed.has('c')) dumpCargo(s);
  if (game.pressed.has(' ')) fireVolley();
  game.pressed.clear();
}

function updateFeel(dt) {
  const s = game.state;
  if (s.phase === 'sail' || s.phase === 'battle') {
    game.volleyTimer -= dt;
    if (game.volleyTimer <= 0) {
      fireVolley();
      game.volleyTimer = VOLLEY_EVERY;
    }
  }
  for (const b of game.feel.shots) b.t += dt / VOLLEY_FLIGHT;
  game.feel.shots = game.feel.shots.filter((b) => b.t < 1);
  game.feel.trauma = Math.max(0, game.feel.trauma - dt * 2);
}

function render() {
  const s = game.state;
  game.layout = {};
  ctx.clearRect(0, 0, W, H);
  if (s.phase === 'sail') renderSail(ctx, game);
  else if (s.phase === 'port') renderPort(ctx, game);
  else if (s.phase === 'battle') renderBattle(ctx, game);
  else renderTally(ctx, game);
}

let last = performance.now();
function frame(now) {
  const dt = Math.min(0.05, (now - last) / 1000);
  last = now;
  handleInput();
  updateFeel(dt);
  render();
  window.__probe = buildProbe(game);
  window.__game = { game };
  if (loaded >= total) game.ready = true;
  requestAnimationFrame(frame);
}

window.__game = { game };
window.__probe = buildProbe(game);
requestAnimationFrame(frame);
