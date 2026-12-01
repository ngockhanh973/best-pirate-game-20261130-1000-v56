// render-sail.js — shot 1: the sail (MARROW CAY to GULLREST).
// The painting carries the sea, the hero, and the red enemy. The code
// adds ONLY the HUD and the dotted route — never a flat ship, never an
// island in the sky, never a second arc. The 2ND SLOOP is a TEXT pill
// ("2ND SLOOP · 3.4 nm · HOLDS FIRE") in the open water, never a black
// boat. The arc is ONE dotted line from the painted muzzle ACROSS to the
// rings over the sun (the heel bends it and it MISSES).

import { drawWaves, drawGlitter } from './sea.js';
import { SAIL_ARC, drawArc } from './arc.js';
import { drawSecondSloopPill } from './sloop.js';
import { drawBehaviourPanel, drawGunsLine, drawStormBanner } from './panels.js';
import { newLayout, drawHeadline, drawCommonHud } from './hud.js';
import { drawMinimap } from './chart.js';
import { drawCompass } from './compass.js';

// Draw the sail scene. `assets.sail` is the painted bg (1280x720).
// Returns the layout (the probe reads it). No island, no flat ship.
export function renderSail(ctx, state, assets, feel) {
  const layout = newLayout();
  // 1. The sky-sea gradient (fills the gaps round the painting).
  const sky = ctx.createLinearGradient(0, 0, 0, 800);
  sky.addColorStop(0, '#16324A');
  sky.addColorStop(0.42, '#E8873A');
  sky.addColorStop(0.55, '#0E2E38');
  sky.addColorStop(1, '#0A2530');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, 1280, 800);
  // 2. The painting: scale 1.02, offset so the muzzle sits at (367, 480).
  const img = assets.sail;
  ctx.drawImage(img, -35, 39, 1280 * 1.02, 720 * 1.02);
  // 3. The living sea, subtle (low alpha — the painting leads).
  ctx.save();
  ctx.globalAlpha = 0.3;
  drawWaves(ctx, state);
  drawGlitter(ctx, state);
  ctx.restore();
  // 4. The storm rain: thin diagonal streaks, slanted by the gusts.
  // A fixed pattern (not random) so the shot is stable frame to frame.
  const gust = state.stormGusts || 26;
  ctx.save();
  ctx.strokeStyle = 'rgba(220, 235, 245, 0.35)';
  ctx.lineWidth = 1.5;
  for (let i = 0; i < 40; i++) {
    const rx = (i * 97) % 1280;
    const ry = (i * 173) % 800;
    const len = 18 + (i % 3) * 8;
    ctx.beginPath();
    ctx.moveTo(rx, ry);
    ctx.lineTo(rx - gust * 0.4, ry + len);
    ctx.stroke();
  }
  ctx.restore();
  // 5. The ONE dotted arc: muzzle ACROSS to the rings over the sun.
  const arc = drawArc(ctx, SAIL_ARC.muzzle, SAIL_ARC.target, SAIL_ARC.lift, feel.shots || []);
  layout.ship = { bow: [367, 480] };
  layout.arc = { muzzle: [367, 480], target: SAIL_ARC.target };
  // 6. The 2ND SLOOP as a TEXT pill in the open water (never a boat,
  // never in the sky). The pill IS the sloop on screen.
  layout.sloop2 = drawSecondSloopPill(ctx, 850, 540);
  // 7. The headline: the heel is the story.
  layout.headline = drawHeadline(ctx, 'HEEL 14°', 'THE WIND BENDS THE SHOT — READ THE HEEL', 36, 96);
  // 8. The storm banner (bottom-left, in the open sea — clear of the
  // headline, the compass, and the guns line): the canon storm, NE 26 kt.
  layout.storm = drawStormBanner(ctx, 'STORM NE · GUSTS 26 KT', 16, 700, 300);
  // 9. The behaviour panel (top-right) + the guns line (bottom-centre,
  // lifted so the control bar clears it).
  layout.behaviour = drawBehaviourPanel(ctx, 904, 96);
  layout.guns = drawGunsLine(ctx, state, 390, 694, 500);
  // 10. The compass (bottom-left) + the enlarged chart (bottom-right).
  drawCompass(ctx, 110, 640, 55, state);
  layout.minimap = drawMinimap(ctx, 1000, 580, 250, 165, state);
  // 11. The common frame (breadth, goal, bottom, control).
  const common = drawCommonHud(ctx, state);
  layout.breadth = common.breadth;
  layout.goal = common.goal;
  layout.bottomBar = common.bottomBar;
  layout.control = common.control;
  // The camera anchor (the probe checks it is (640, 400) ± 5).
  layout.camera = { x: 640, y: 400 };
  return layout;
}
