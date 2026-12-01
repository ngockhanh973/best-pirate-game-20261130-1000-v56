// Shot 1 — BROADSIDE! The thesis: the PAINTED ship (bg-sail) IS the
// hero — the code ship is hidden, never drawn on top of the painted one
// (that was the doubling bug). The broadside actually firing: the arc +
// volley start at the painted ship's muzzle flash, the second sloop
// holding fire on the waterline at the horizon, and a dense HUD —
// goal chain, enemy behaviour, guns status, enlarged chart, compass.
// The painted red-sailed ship at the far right IS the crimson sloop
// (Captain Morrow's ship, per state.js) — no code crimson is drawn, or
// there would be two red-sailed ships.
import { PALETTE, headline, label, pill } from './theme.js';
import { drawSea } from './sea.js';
import { drawRain, drawLightning } from './storm.js';
import { drawSloop } from './sloop.js';
import { drawArc } from './arc.js';
import { drawCompass } from './compass.js';
import { drawMinimap } from './chart.js';
import { stormBanner, breadthBar, enemyBehaviourPanel } from './panels.js';
import { drawHud } from './hud.js';
import { drawBurst, drawVolley } from './feel.js';

// Painted muzzle (measured from bg-sail.png, brightest flash pixel):
// img (394,432) -> canvas (367,480). The arc + volley start here.
// Painted hero bbox (canvas): sails + hull, img x 60-420 y 55-560.
const PAINTED_MUZZLE = [367, 480];
const PAINTED_SHIP = { x: -4, y: 61, w: 400, h: 561, bow: PAINTED_MUZZLE };

export function renderSail(ctx, game) {
  const { state, time, layout } = game;
  drawSea(ctx, 1280, 800, time, state.seed, state.phase);
  drawRain(ctx, 1280, 800, time, 60);
  drawLightning(ctx, 980, 165, time);
  layout.breadthBar = breadthBar(ctx, state);
  // Goal chain (top-centre gap between the HUD cards): the current goal.
  // Short enough to fit the 360-920 gap between the cards (the old
  // 52-char line ran under both cards).
  label(ctx, 'GOAL ▸ SEA LORD 1/6 MORROW — SINK THE SLOOP', 640, 50, 16, PALETTE.gold, 'center');
  const { x: ox, y: oy } = game.offset;
  ctx.save();
  ctx.translate(ox, oy);
  // No code island: the painted bg already has GULLREST (lighthouse
  // island). No code hero ship: the painted ship IS the hero.
  layout.island = null;
  layout.ship = PAINTED_SHIP;
  // Arc from the painted muzzle to the rings (the twist: it bends with
  // heel and misses). The volley tracks this arc, so the broadside is
  // live out of the painted ship's broadside.
  layout.arc = drawArc(ctx, PAINTED_MUZZLE, [640, 300], state.heel);
  // No code crimson sloop: the painted red-sailed ship IS the crimson
  // sloop (Morrow). Drawing a flat code one would double it.
  layout.sloop = null;
  // 2nd sloop ON the waterline (bg-1 horizon ~333 canvas, sea below):
  // hull at y 360-378 in the teal sea, mast into the sunset, labels
  // below the hull. Clear of the island (ends x=984) and the painted
  // enemy's sails (start x=1095).
  layout.sloop2 = drawSloop(ctx, 1000, 360, 0.65, 'black');
  label(ctx, '2ND SLOOP 3.4 nm', 1000, 406, 19, PALETTE.white, 'center');
  label(ctx, 'HOLDS FIRE', 1000, 430, 19, PALETTE.white, 'center');
  // The volley + flash, in world space so the balls track the arc.
  drawVolley(ctx, game.feel);
  for (const b of game.feel.bursts) drawBurst(ctx, b);
  ctx.restore();
  // Enemy behaviour panel (right, open sea below the 2nd sloop's
  // labels): the crimson sloop's true FSM rules from ai.js.
  layout.behaviour = enemyBehaviourPanel(ctx, 855, 450);
  // Guns status line (bottom-left, beside the compass): 5 balls per
  // volley (feel.js), reload + powder from live state (1 powder = 1
  // volley, per the POWDER buy option's "AMMO FOR 8 VOLLEYS"). Moved
  // here from below the ship card — the old spot ran under the storm
  // banner and cut off "POWDER FOR 8 VOLLEYS".
  label(ctx, `5 BALLS / VOLLEY · RELOAD ${state.reload.toFixed(1)}s · POWDER FOR ${state.powder} VOLLEYS`, 130, 700, 16, PALETTE.gold, 'left');
  // Compass moved to the bottom-left open sea (the painted enemy's
  // sails occupy the old top-right spot). Wind is also in the stat card.
  layout.compass = drawCompass(ctx, 65, 692, 50, 315);
  // Enlarged chart panel (bottom-right): grid + ship marker + route.
  // Clear of the painted enemy's hull (starts x=1095) and the bottom bar.
  layout.minimap = drawMinimap(ctx, 830, 545, 250, 165);
  Object.assign(layout, drawHud(ctx, state));
  layout.headline = headline(ctx, 'BROADSIDE!', 640, 122, 84, PALETTE.cream);
  label(ctx, 'COPPERLAW REACH · LANTERNDUSK', 640, 158, 26, PALETTE.cream, 'center');
  layout.storm = stormBanner(ctx, 640, 197, 'STORM AHEAD — GUSTS 26 kt');
  layout.enemy = pill(ctx, 640, 244, 'CRIMSON SLOOP · 2.1 nm', { size: 22 });
  // Arc note in the open sky between the rings and the 2nd sloop.
  layout.arcNote = pill(ctx, 860, 270, 'ARC BENDS WITH HEEL — MISS', { size: 19 });
  label(ctx, 'WASD HELM · SPACE FIRE · C DUMP · 1/2/3 BOARD', 640, 738, 24, PALETTE.white, 'center');
  return layout;
}
