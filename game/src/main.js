// TIDEWRAKE v59 — main: boot, game loop, input, and the phase machine.
// The game is one scripted leg in four phases (sail → port → battle →
// tally), each phase a full-screen shot. ?shot=N stages one shot with its
// canon numbers for screenshots; without it, the leg plays live on keys
// (Enter advances, 1/2/3 pick, C dumps, Space fires, R restarts).

import { freshState, applyKey, CANON } from './state.js';
import { freshFeel, stepFeel, maxShotT } from './arc.js';
import { renderSail } from './render-sail.js';
import { renderPort } from './render-port.js';
import { renderBattle } from './render-battle.js';
import { renderTally } from './render-tally.js';
import { installProbe } from './probe.js';

const W = 1280;
const H = 800;
const BG = {
  sail: 'assets/bg-sail.png',
  port: 'assets/bg-port.jpg',
  battle: 'assets/bg-battle.png',
  tally: 'assets/bg-tally.jpg',
};

function loadImage(src) {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

function shotState(n) {
  if (n === 1) return freshState('sail');
  if (n === 2) return freshState('port');
  if (n === 3) return { ...CANON.battleDumped };
  if (n === 4) return freshState('tally');
  return freshState('sail');
}

async function boot() {
  const canvas = document.getElementById('game');
  const ctx = canvas.getContext('2d');
  const params = new URLSearchParams(location.search);
  const shot = Number(params.get('shot') || 0);

  const game = {
    state: shot ? shotState(shot) : freshState('sail'),
    feel: freshFeel(),
    layout: {},
    images: {},
    camera: { x: 640, y: 400 },
    now: 0,
    ready: false,
    W,
    H,
  };
  game.stagedShot = shot || null;
  installProbe(game);

  // Load the four painted backgrounds before the first frame.
  const [sail, port, battle, tally] = await Promise.all([
    loadImage(BG.sail),
    loadImage(BG.port),
    loadImage(BG.battle),
    loadImage(BG.tally),
  ]);
  game.images = { sail, port, battle, tally };
  for (const [k, img] of Object.entries(game.images)) {
    if (!img) console.error(`background missing: ${BG[k]}`);
  }

  // Live keys. Edge-triggered: the keydown applies at once.
  window.addEventListener('keydown', (ev) => {
    if (ev.repeat) return;
    const key = ev.key;
    if (key === ' ') {
      ev.preventDefault();
      if (game.state.phase === 'sail' || game.state.phase === 'battle') {
        game.feel.lastVolley = -1e9; // fire a volley on the next frame
      }
      return;
    }
    const next = applyKey(game.state, key);
    if (next !== game.state) {
      game.state = next;
      game.layout = {};
    }
  });

  function render() {
    game.layout = {};
    const s = game.state;
    if (s.phase === 'sail') renderSail(ctx, game);
    else if (s.phase === 'port') renderPort(ctx, game);
    else if (s.phase === 'battle') renderBattle(ctx, game);
    else renderTally(ctx, game);
  }

  function frame(now) {
    game.now = now;
    stepFeel(game.feel, now, game.state.phase);
    render();
    if (!game.ready) game.ready = true;
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}

boot();
