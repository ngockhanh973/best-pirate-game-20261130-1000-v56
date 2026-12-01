// Shot 1 — BROADSIDE! The thesis: LANTERNDUSK heeled 14 degrees under a
// storm banner, the broadside actually firing (cannonballs in flight +
// smoke + flash), the arc lane running through open water, the second
// sloop holding fire under a big readable compass, and a small minimap in
// the corner (gap 2: no full chart panel in shot 1).
import { PALETTE, headline, label, pill } from './theme.js';
import { drawSea } from './sea.js';
import { drawRain, drawLightning } from './storm.js';
import { drawIsland } from './island.js';
import { drawShip } from './ship.js';
import { drawSloop } from './sloop.js';
import { drawArc } from './arc.js';
import { drawCompass } from './compass.js';
import { drawMinimap } from './chart.js';
import { stormBanner } from './panels.js';
import { drawHud } from './hud.js';
import { drawBurst, drawVolley } from './feel.js';

export function renderSail(ctx, game) {
  const { state, time, layout } = game;
  drawSea(ctx, 1280, 800, time, state.seed, state.phase);
  drawRain(ctx, 1280, 800, time, 60);
  drawLightning(ctx, 980, 165, time);
  const { x: ox, y: oy } = game.offset;
  ctx.save();
  ctx.translate(ox, oy);
  layout.island = drawIsland(ctx, 130, 240, 190, 'MARROW CAY');
  layout.ship = drawShip(ctx, 360, 540, state.heel, 1);
  const muzzle = layout.ship.bow;
  layout.arc = drawArc(ctx, muzzle, [640, 300], state.heel);
  layout.sloop = drawSloop(ctx, 880, 395, 1.0, 'crimson');
  label(ctx, 'CRIMSON SLOOP', 880, 478, 20, PALETTE.white, 'center');
  layout.sloop2 = drawSloop(ctx, 1100, 250, 0.8, 'black');
  label(ctx, '2ND SLOOP 3.4 nm', 1100, 296, 20, PALETTE.white, 'center');
  label(ctx, 'HOLDS FIRE', 1100, 320, 20, PALETTE.white, 'center');
  // The volley + flash, in world space so the balls track the arc.
  drawVolley(ctx, game.feel);
  for (const b of game.feel.bursts) drawBurst(ctx, b);
  ctx.restore();
  layout.compass = drawCompass(ctx, 1105, 400, 60, 315);
  // Small minimap in the corner (gap 2) — the full chart lives in shot 4.
  layout.minimap = drawMinimap(ctx, 1050, 560, 200, 150);
  Object.assign(layout, drawHud(ctx, state));
  layout.headline = headline(ctx, 'BROADSIDE!', 640, 92, 84, PALETTE.cream);
  label(ctx, 'COPPERLAW REACH · LANTERNDUSK', 640, 128, 26, PALETTE.cream, 'center');
  layout.storm = stormBanner(ctx, 640, 167, 'STORM AHEAD — GUSTS 26 kt');
  layout.enemy = pill(ctx, 640, 214, 'CRIMSON SLOOP · 2.1 nm', { size: 22 });
  // Arc note in the open sky between the rings and the 2nd sloop.
  layout.arcNote = pill(ctx, 860, 240, 'ARC BENDS WITH HEEL — MISS', { size: 19 });
  label(ctx, 'WASD HELM · SPACE FIRE · C DUMP', 640, 738, 24, PALETTE.white, 'center');
  return layout;
}
