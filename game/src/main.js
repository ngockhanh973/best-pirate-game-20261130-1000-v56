// LANTERNDUSK — boot, live loop and phase dispatch. The loop updates the
// real systems (helm, sloop FSM, camera, feel, audio) and then asks the
// renderer of the live phase to draw from that state. No shot functions,
// no phase pictures: the same loop draws every phase.
import { parseShot } from './shots.js';
import { applyPhase } from './state.js';
import { makeRng } from './rng.js';
import { loadBackground, loadBackgrounds } from './sea.js';
import { makeCamera, stepCamera, cameraOffset } from './camera.js';
import { makeFeel, stepFeel, fireCannon, shakeOffset } from './feel.js';
import { makeSloop, stepSloop, SLOOP_STATES } from './ai.js';
import { makeInput, attachInput, wasPressed, helmDelta, endFrameInput } from './input.js';
import { makeAudio, ensureAudio, stepAudio, duckMusic } from './audio.js';
import { writeSave } from './save.js';
import { BUY_OPTIONS, bestBuy } from './decisions.js';
import { renderSail } from './render-sail.js';
import { renderPort } from './render-port.js';
import { renderBattle } from './render-battle.js';
import { renderTally } from './render-tally.js';
import { buildProbe } from './probe.js';

const BG_DEFAULT = 'assets/media-generation-dusk-sea-bg-0-ec0e20ba-b4c7-4893-a3ca-e309bbb99abd.jpg';
const BG_PHASE = {
  // Painted ship (user order 01/12): sail + battle use the painted
  // bg-1/bg-3 (the painted ship IS the hero — the code ship is hidden
  // in those shots, so there is no doubling). Port keeps bg-port (a
  // harbour naturally has several ships) and tally keeps bg-tally (its
  // AI ship is a small horizon silhouette, no doubling).
  sail: 'assets/bg-sail.png',
  battle: 'assets/bg-battle.png',
  port: 'assets/bg-port.jpg',
  tally: 'assets/bg-tally.jpg',
};
const RENDERERS = { sail: renderSail, port: renderPort, battle: renderBattle, tally: renderTally };
const NEXT_PHASE = { sail: 'port', port: 'battle', battle: 'tally', tally: 'sail' };
const SHIP_HOME = {
  sail: { x: 360, y: 540, heading: -0.35 },
  port: { x: 90, y: 660, heading: 0 },
  battle: { x: 200, y: 560, heading: -0.2 },
  tally: { x: 640, y: 400, heading: 0 },
};

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const { phase, seed } = parseShot();

const game = {
  state: applyPhase(phase),
  rng: makeRng(seed),
  time: 0,
  frame: 0,
  layout: {},
  feel: makeFeel(),
  sloop: makeSloop(),
  camera: makeCamera(),
  input: makeInput(),
  audio: makeAudio(),
  offset: { x: 0, y: 0 },
  ready: false,
  nextVolley: 0,
};

let home = SHIP_HOME[phase];
game.state.ship = { x: home.x, y: home.y, heading: home.heading, speed: game.state.speed };
game.camera.x = 640;
game.camera.y = 400;

if (phase === 'sail') { game.sloop.state = SLOOP_STATES.CLOSING; game.sloop.distNm = 2.1; }
if (phase === 'port') { game.sloop.state = SLOOP_STATES.CLOSING; game.sloop.distNm = 4.5; }
if (phase === 'battle' || phase === 'tally') {
  game.sloop.state = SLOOP_STATES.FLEEING; game.sloop.distNm = 3.4; game.sloop.hull = 42;
}

attachInput(game.input);

function liveKeys() {
  const { input, state } = game;
  if (wasPressed(input, 'Space')) {
    const arc = game.layout.arc;
    const bow = game.layout.ship ? game.layout.ship.bow : [state.ship.x + 280, state.ship.y];
    if (arc) fireCannon(game.feel, arc.muzzle, arc.rings, state.heel);
    else fireCannon(game.feel, bow);
    duckMusic(game.audio);
    state.reload = state.reload;
  }
  if (wasPressed(input, 'KeyC') && state.phase === 'battle') {
    state.dumped = true;
  }
  for (const opt of BUY_OPTIONS) {
    if (wasPressed(input, `Digit${opt.key}`) && state.phase === 'port') {
      state.picked = opt.id;
      state.gold = 1240 - opt.cost;
    }
  }
  // Boarding choices in battle (real state, not dead buttons): 1 grapples
  // her, 2 fires another volley, 3 lets her go. The canon numbers do not
  // change — the prize is already counted — but the choice is recorded and
  // shown (GRAPPLED / LET HER GO feedback in the battle render).
  if (state.phase === 'battle') {
    if (wasPressed(input, 'Digit1')) state.boarded = 'grapple';
    if (wasPressed(input, 'Digit2')) {
      state.boarded = 'fire';
      const arc = game.layout.arc;
      if (arc) fireCannon(game.feel, arc.muzzle, arc.rings, state.heel);
    }
    if (wasPressed(input, 'Digit3')) state.boarded = 'letgo';
  }
  if (wasPressed(input, 'Enter')) {
    const next = NEXT_PHASE[state.phase];
    game.state = applyPhase(next);
    game.state.ship = {
      x: SHIP_HOME[next].x, y: SHIP_HOME[next].y,
      heading: SHIP_HOME[next].heading, speed: game.state.speed,
    };
    home = SHIP_HOME[next];
    game.layout = {};
    writeSave(game.state);
  }
  if (wasPressed(input, 'KeyM')) ensureAudio(game.audio);
}

function step(dt) {
  const { state, input } = game;
  state.ship.heading += helmDelta(input, dt);
  const sailing = input.keys.has('KeyW') || input.keys.has('ArrowUp');
  if (sailing) {
    state.ship.x += Math.cos(state.ship.heading) * state.speed * dt * 9;
    state.ship.y += Math.sin(state.ship.heading) * state.speed * dt * 9;
  }
  state.ship.x = Math.max(60, Math.min(1220, state.ship.x));
  state.ship.y = Math.max(120, Math.min(740, state.ship.y));
  stepSloop(game.sloop, dt, { x: state.ship.x, y: state.ship.y, windKt: state.windKt, time: game.time });
  stepFeel(game.feel, dt);
  // Sail + battle: the ship returns fire as the sloop closes / flees —
  // an opening volley at boot, then one every 1.2s, so the broadside is
  // live in the capture. The arc bends with heel, so the volley misses:
  // that is the twist (ARC BENDS WITH HEEL — MISS).
  if ((state.phase === 'sail' || state.phase === 'battle') && game.frame > 2 && game.layout.arc && game.time >= game.nextVolley) {
    fireCannon(game.feel, game.layout.arc.muzzle, game.layout.arc.rings, state.heel);
    game.nextVolley = game.time + 1.2;
  }
  stepAudio(game.audio, { enemyState: game.sloop.state });
  const anchor = { x: 640 + (state.ship.x - home.x), y: 400 + (state.ship.y - home.y), heading: state.ship.heading };
  stepCamera(game.camera, anchor, dt, sailing);
  const shake = shakeOffset(game.feel, game.time);
  game.camera.shakeX = shake.x;
  game.camera.shakeY = shake.y;
  game.offset = cameraOffset(game.camera, 1280, 800);
}

function frame(ts) {
  const dt = Math.min(0.05, (ts - (frame.last || ts)) / 1000 || 0.016);
  frame.last = ts;
  game.time += dt;
  game.frame += 1;
  liveKeys();
  step(dt);
  ctx.save();
  ctx.clearRect(0, 0, 1280, 800);
  game.layout = RENDERERS[game.state.phase](ctx, game);
  ctx.restore();
  window.__probe = buildProbe(game);
  window.__probe.bestBuy = bestBuy(game.state);
  if (game.frame >= 3) game.ready = true;
  endFrameInput(game.input);
  requestAnimationFrame(frame);
}

window.__game = {
  game,
  setPhase(name) {
    game.state = applyPhase(name);
    game.layout = {};
  },
  setState(patch) { Object.assign(game.state, patch); },
  drive(dx, dy) { game.state.ship.x += dx; game.state.ship.y += dy; },
  renderGameToText() {
    const s = game.state;
    return `${s.phase} gold=${s.gold} hull=${s.hull}% heel=${s.heel} wind=${s.wind} sloop=${game.sloop.state} ${game.sloop.distNm.toFixed(1)}nm`;
  },
};

Promise.race([
  Promise.all([loadBackground(BG_DEFAULT), loadBackgrounds(BG_PHASE)]),
  new Promise((resolve) => setTimeout(() => resolve(false), 3000)),
]).then(() => requestAnimationFrame(frame));
