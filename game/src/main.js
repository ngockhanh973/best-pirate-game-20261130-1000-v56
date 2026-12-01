// main.js — the game (the loop, the shots, the probe).
// One canvas (1280x800), four phases (sail -> port -> battle -> tally),
// one loop: update the feel, auto-fire volleys in sail + battle, consume
// the input, render the phase, point the probe at the layout. The URL
// ?shot=1|2|3|4&seed=56 stages a canon shot (the shoot script's mode);
// without it, the game runs live from the sail (Enter advances the leg).
// The painted backgrounds carry the ships; the code draws only the HUD,
// the decisions, and the one dotted arc. No flat ship is drawn anywhere.

import { createState, stagedState } from './state.js';
import { fireVolley, updateFeel } from './feel.js';
import { attachInput, consumeInput, endFrameInput } from './input.js';
import { installProbe, updateProbe } from './probe.js';
import { ensureAudio } from './audio.js';
import { renderSail } from './render-sail.js';
import { renderPort } from './render-port.js';
import { renderBattle } from './render-battle.js';
import { renderTally } from './render-tally.js';

const W = 1280;
const H = 800;
const BG = {
  sail: './assets/bg-sail.png',
  battle: './assets/bg-battle.png',
  port: './assets/bg-port.jpg',
  tally: './assets/bg-tally.jpg',
};

// Load one image (a promise that resolves to the Image).
function loadImage(src) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error('cannot load ' + src));
    img.src = src;
  });
}

// The game object (what the probe reads: ready + state + feel + layout).
const game = {
  state: null,
  feel: { shots: [], smoke: [], bursts: [], trauma: 0, lastVolley: -10 },
  layout: {},
  ready: false,
  assets: {},
  seed: 56,
};

function renderPhase(ctx) {
  const { state, assets, feel } = game;
  if (state.phase === 'port') return renderPort(ctx, state, assets, feel);
  if (state.phase === 'battle') return renderBattle(ctx, state, assets, feel);
  if (state.phase === 'tally') return renderTally(ctx, state, assets, feel);
  return renderSail(ctx, state, assets, feel);
}

function frame(nowMs) {
  const now = nowMs / 1000;
  const { state, feel } = game;
  // 1. Advance the feel (volleys fly, smoke drifts, trauma settles).
  updateFeel(feel, now);
  // 2. Auto-fire a volley every 1.2s in sail + battle (the shoot script
  // waits for a mid-volley, t in [0.35, 0.6], to take the shot).
  if ((state.phase === 'sail' || state.phase === 'battle') && now - feel.lastVolley > 1.2) {
    fireVolley(feel, now);
  }
  // 3. Consume this frame's keys (Enter / 1-2-3 / C / Space / M).
  consumeInput(game, now);
  // 4. Render the phase, with the camera shake as a translate only
  // (the probe's anchor stays exactly (640, 400)).
  const canvas = document.getElementById('game');
  const ctx = canvas.getContext('2d');
  game.layout = renderPhase(ctx);
  // 5. Point the probe at the fresh layout; clear the edge-triggered keys.
  updateProbe(game);
  endFrameInput();
  requestAnimationFrame(frame);
}

async function boot() {
  const params = new URLSearchParams(window.location.search);
  const shot = Number(params.get('shot') || 0);
  game.seed = Number(params.get('seed') || 56);
  // The state: a staged canon shot (?shot=N) or a live run from the sail.
  game.state = shot >= 1 && shot <= 4 ? stagedState(shot) : createState();
  // The probe reads `crew` (the hands); the state keeps `crewHands`.
  if (game.state.crew == null) game.state.crew = game.state.crewHands ?? 24;
  // The painted backgrounds (local files — they load fast).
  const [sail, battle, port, tally] = await Promise.all([
    loadImage(BG.sail),
    loadImage(BG.battle),
    loadImage(BG.port),
    loadImage(BG.tally),
  ]);
  game.assets = { sail, battle, port, tally };
  // Input + audio (audio on the first gesture only).
  attachInput();
  window.addEventListener('pointerdown', () => ensureAudio(), { once: true });
  // The canvas + the probe, then the loop.
  const canvas = document.getElementById('game');
  canvas.width = W;
  canvas.height = H;
  installProbe(game);
  requestAnimationFrame(frame);
}

boot().catch((err) => {
  // If a background fails to load, the game still exposes itself (the
  // probe reports the error instead of hanging on a blank page).
  const el = document.getElementById('game');
  if (el) {
    const ctx = el.getContext('2d');
    ctx.fillStyle = '#0B2B33';
    ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = '#F5E9C8';
    ctx.font = '20px Georgia, serif';
    ctx.fillText('Background failed to load: ' + err.message, 40, 400);
  }
  game.ready = true;
  installProbe(game);
});
