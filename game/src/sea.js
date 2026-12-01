// The sea: per-phase AI backdrops (bg-sail/port/battle/tally) as the far
// layer, code-drawn swell and foam as the near layer, and a dusk gradient
// up top so cream HUD stays readable. Depth in two layers, never one flat
// colour. Falls back to the plain dusk-sea painting when a phase backdrop
// has not loaded yet.
import { PALETTE } from './theme.js';

const bgByPhase = {};
let bgImage = null;
let bgReady = false;

export function loadBackground(src) {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => { bgImage = img; bgReady = true; resolve(true); };
    img.onerror = () => resolve(false);
    img.src = src;
  });
}

export function loadBackgrounds(map) {
  const jobs = Object.entries(map).map(([phase, src]) => new Promise((resolve) => {
    const img = new Image();
    img.onload = () => { bgByPhase[phase] = img; resolve(true); };
    img.onerror = () => resolve(false);
    img.src = src;
  }));
  return Promise.all(jobs);
}

export function drawSea(ctx, w, h, time, rngSeed, phase) {
  const img = (phase && bgByPhase[phase]) || (bgReady ? bgImage : null);
  if (img) {
    const scale = Math.max(w / img.width, h / img.height);
    const dw = img.width * scale;
    const dh = img.height * scale;
    ctx.drawImage(img, (w - dw) / 2, (h - dh) / 2, dw, dh);
  } else {
    const g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, '#1B2340');
    g.addColorStop(0.45, '#27335C');
    g.addColorStop(0.62, '#0B2E33');
    g.addColorStop(1, '#07222A');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
  }
  // Dusk shade up top: the HUD sits on it.
  const shade = ctx.createLinearGradient(0, 0, 0, 260);
  shade.addColorStop(0, 'rgba(10,12,30,0.55)');
  shade.addColorStop(1, 'rgba(10,12,30,0)');
  ctx.fillStyle = shade;
  ctx.fillRect(0, 0, w, 260);
  // Near-layer swell: slow foam arcs drifting with time.
  ctx.save();
  ctx.strokeStyle = 'rgba(242,230,201,0.28)';
  ctx.lineWidth = 3;
  for (let i = 0; i < 14; i++) {
    const x = ((i * 173 + rngSeed * 7 + time * 12) % (w + 240)) - 120;
    const y = 470 + ((i * 97) % 300);
    ctx.beginPath();
    ctx.arc(x, y, 42 + (i % 3) * 18, Math.PI * 1.15, Math.PI * 1.85);
    ctx.stroke();
  }
  ctx.restore();
}

export { PALETTE };
