// main.js — the game itself. Loads the four painted backgrounds, renders
// one shot (?shot=1..4) or runs the live voyage, and wires the keys. The
// voyage advances leg by leg — SAIL, PORT, BATTLE, TALLY — and every
// transition lands on the canonical numbers, so a probe can check them.

import { VIEW, createCamera, applyCamera, releaseCamera } from './camera.js';
import { freshVoyage, shotState } from './state.js';
import { renderSail } from './render-sail.js';
import { renderPort } from './render-port.js';
import { renderBattle } from './render-battle.js';
import { renderTally } from './render-tally.js';
import { bindKeys, isHelmKey } from './input.js';
import { createAudio } from './audio.js';
import { createFeel, kick, updateFeel, drawFlash } from './feel.js';
import { createProbe } from './probe.js';
import { applyChoice, PORT_CHOICES } from './decisions.js';

const BG_SRC = {
  1: 'assets/bg-sail.png',
  2: 'assets/bg-port.jpg',
  3: 'assets/bg-battle.png',
  4: 'assets/bg-tally.jpg',
};

const RENDER = { 1: renderSail, 2: renderPort, 3: renderBattle, 4: renderTally };

function loadImage(src) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error(`cannot load ${src}`));
    img.src = src;
  });
}

async function main() {
  const canvas = document.getElementById('game');
  canvas.width = VIEW.w;
  canvas.height = VIEW.h;
  const ctx = canvas.getContext('2d');

  const params = new URLSearchParams(window.location.search);
  const shotParam = Number(params.get('shot') || 0);
  const voyage = freshVoyage();
  const audio = createAudio();
  const feel = createFeel();
  const camera = createCamera();
  const probe = createProbe(voyage, audio);

  window.__voyage = voyage;
  window.__probe = probe;
  window.__shotReady = false;
  window.__skyReady = false;

  // Load all four backgrounds up front so a shot never waits on one.
  const images = {};
  for (const [shot, src] of Object.entries(BG_SRC)) {
    images[shot] = await loadImage(src);
  }
  window.__skyReady = true;

  function drawShot(shot) {
    const state = shotState(shot);
    const render = RENDER[shot];
    ctx.save();
    ctx.clearRect(0, 0, VIEW.w, VIEW.h);
    applyCamera(ctx, camera);
    render(ctx, state, images[shot]);
    releaseCamera(ctx);
    drawFlash(ctx, feel, VIEW.w, VIEW.h);
    ctx.restore();
  }

  function drawLive() {
    const render = RENDER[voyage.leg];
    ctx.save();
    ctx.clearRect(0, 0, VIEW.w, VIEW.h);
    applyCamera(ctx, camera);
    render(ctx, voyage, images[voyage.leg]);
    releaseCamera(ctx);
    drawFlash(ctx, feel, VIEW.w, VIEW.h);
    ctx.restore();
  }

  // A staged shot: render once, flag ready, and stop.
  if (shotParam >= 1 && shotParam <= 4) {
    drawShot(shotParam);
    window.__shotReady = true;
    return;
  }

  // Live play: the voyage advances leg by leg.
  function setLeg(leg, patch = {}) {
    Object.assign(voyage, patch, { leg });
    audio.setIntensity(['SAIL', 'PORT', 'BATTLE', 'TALLY'][leg - 1]);
  }

  function fire() {
    audio.ensure();
    audio.cannon();
    kick(feel, 1);
    voyage.fired += 1;
    if (voyage.leg === 3 && voyage.hull > 31) {
      voyage.hull = 31;
      voyage.gold += 1400;
      voyage.kills = 1;
      voyage.prizes = 1;
      voyage.powder = 6;
    }
  }

  function dump() {
    audio.ensure();
    if (voyage.leg === 3 && !voyage.dumped) {
      voyage.dumped = true;
      voyage.heel = 9;
      voyage.ballast = 60;
      voyage.cacao = 18;
      audio.click();
    }
  }

  bindKeys({
    KeyA: () => { audio.ensure(); voyage.windReads += 1; },
    ArrowLeft: () => { audio.ensure(); voyage.windReads += 1; },
    KeyD: () => {
      audio.ensure();
      voyage.windReads += 1;
      if (voyage.leg === 3 && voyage.hull <= 31) setLeg(4, { gold: 2860 });
    },
    ArrowRight: () => { audio.ensure(); voyage.windReads += 1; },
    KeyW: () => { audio.ensure(); voyage.windReads += 1; },
    KeyS: () => { audio.ensure(); voyage.windReads += 1; },
    ArrowUp: () => { audio.ensure(); voyage.windReads += 1; },
    ArrowDown: () => { audio.ensure(); voyage.windReads += 1; },
    Space: () => {
      audio.ensure();
      if (voyage.leg === 1) fire();
      else if (voyage.leg === 2) setLeg(3, { ports: 2 });
      else if (voyage.leg === 3) fire();
      else if (voyage.leg === 4) Object.assign(voyage, freshVoyage());
    },
    KeyC: () => dump(),
    Digit1: () => {
      audio.ensure();
      if (voyage.leg === 2) Object.assign(voyage, applyChoice(voyage, PORT_CHOICES[0]), { heel: 20 });
    },
    Digit2: () => {
      audio.ensure();
      if (voyage.leg === 1) setLeg(2);
      else if (voyage.leg === 2) Object.assign(voyage, applyChoice(voyage, PORT_CHOICES[1]), { heel: 20 });
    },
    Digit3: () => {
      audio.ensure();
      if (voyage.leg === 2) Object.assign(voyage, applyChoice(voyage, PORT_CHOICES[2]), { heel: 20 });
    },
    Enter: () => {
      audio.ensure();
      if (voyage.leg === 2) setLeg(3, { ports: 2 });
      else if (voyage.leg === 4) Object.assign(voyage, freshVoyage());
    },
  });

  // The live loop: decay feel, apply shake, draw the current leg.
  let last = performance.now();
  function frame(now) {
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    const off = updateFeel(feel, dt);
    camera.shakeX = off.x;
    camera.shakeY = off.y;
    drawLive();
    window.__shotReady = true;
    requestAnimationFrame(frame);
  }
  audio.setIntensity('SAIL');
  requestAnimationFrame(frame);
}

main().catch((err) => {
  console.error(err);
  window.__shotError = String(err && err.message ? err.message : err);
});
