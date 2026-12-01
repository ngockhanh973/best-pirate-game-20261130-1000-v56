// TIDEWRAKE shot 1 — sail. The thesis: the wind bends the shot. The sea is
// a chart of bright numbered lanes, the hero ship is ringed in gold, the arc
// is thick, the range is stamped red, and every count of the leg is on screen.

import { CREAM, GOLD, INK, pill, ring, text } from './theme.js';
import { drawWindLanes } from './wind.js';
import { drawArcPath, drawBalls, drawRangePill, drawShotPill, drawTargetRing } from './arc.js';
import { drawChart } from './chart.js';
import {
  drawTopBar, drawBottomBar, drawGoal, drawBehaviour, drawWindPanel,
  drawAmmoTable, drawStormPill, drawSailHo, drawHeadline,
} from './hud.js';

export const BOW_SAIL = { x: 367, y: 480 };
export const TARGET_SAIL = { x: 1080, y: 440 };

/** The hero marker: a gold ring around the ship and a YOU tag on the ring. */
export function drawYouMarker(ctx, layout, bow) {
  const cx = 195;
  const cy = bow.y;
  ring(ctx, cx, cy, 160, 140, GOLD, 4);
  const tag = pill(ctx, 120, cy - 140, 170, 34, GOLD, '▼ YOU · LANTERNDUSK', 'bold 15px Georgia, serif', INK, '#7d5c0a');
  layout.youMarker = { x: cx - 160, y: cy - 140, rx: 160, ry: 140, text: 'YOU · LANTERNDUSK', tag };
  return layout.youMarker;
}

export function renderSail(ctx, game) {
  const { state, feel, layout, images } = game;
  const L = layout;
  L.shot = 1;
  if (images.sail) ctx.drawImage(images.sail, 0, 0, 1280, 800);
  drawWindLanes(ctx, L);
  drawYouMarker(ctx, L, BOW_SAIL);
  const muzzle = { ...BOW_SAIL };
  const target = { ...TARGET_SAIL };
  drawArcPath(ctx, muzzle, target, 40);
  drawBalls(ctx, muzzle, target, feel.shots, 40);
  drawTargetRing(ctx, L, target.x, target.y, 50);
  drawRangePill(ctx, L, 494, 360, '2.1', 5);
  drawShotPill(ctx, L, 560, 500, 'RUM', 271, 5);
  const sloop = pill(ctx, 480, 552, 280, 36, CREAM, '2ND SLOOP · 3.4 nm · HOLDS FIRE', 'bold 16px Georgia, serif', INK, '#3a2a1a');
  L.sloop2 = sloop;
  drawSailHo(ctx, L, state);
  drawStormPill(ctx, L);
  drawHeadline(ctx, L, 'THE WIND BENDS THE SHOT', 'HEEL 14° · WIND NW 14 · SHOT BENDS 7° — FIRE ON THE ROLL', 88);
  drawTopBar(ctx, L, state);
  drawGoal(ctx, L, state);
  drawBehaviour(ctx, L, state);
  drawWindPanel(ctx, L, state);
  drawAmmoTable(ctx, L, state);
  drawChart(ctx, L, 800, 560, 464, 186);
  drawBottomBar(ctx, L, state);
  L.ship = { bow: { ...BOW_SAIL } };
  L.arc = { muzzle: { ...BOW_SAIL } };
  L.camera = { x: 640, y: 400 };
}
