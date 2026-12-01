// render-sail.js — shot 1, under sail. The cover: the painted galleon on a
// golden sea, the dotted arc across the sky, and the HUD that reads like a
// captain's log — a poetic headline with hard numbers, a goal chain with a
// bar and a next step, a two-row breadth bar, and wind quoted three ways.

import { COLORS, headline, subhead } from './theme.js';
import { shotBendDegrees } from './wind.js';
import { MUZZLE_SAIL, RINGS_SAIL } from './ship.js';
import { SECOND_SLOOP, CRIMSON_SLOOP, secondSloopLines } from './sloop.js';
import { drawArc, arcLabel } from './arc.js';
import { drawMiniChart } from './chart.js';
import { drawCompass } from './compass.js';
import { drawBehaviour, drawSloopPill } from './panels.js';
import { drawBreadth, drawGoal, drawGuns, drawBottomBar, drawControls, drawStorm } from './hud.js';
import { vignette } from './sea.js';

/** Draw an image to cover the whole canvas (centre-cropped, no stretch). */
function cover(ctx, img, w, h) {
  const s = Math.max(w / img.naturalWidth, h / img.naturalHeight);
  const dw = img.naturalWidth * s;
  const dh = img.naturalHeight * s;
  ctx.drawImage(img, (w - dw) / 2, (h - dh) / 2, dw, dh);
}

/** Render shot 1 (SAIL) onto ctx with the loaded background image. */
export function renderSail(ctx, state, bg) {
  const W = 1280;
  const H = 800;
  cover(ctx, bg, W, H);
  vignette(ctx, W, H, 0.12);

  drawBreadth(ctx, state);
  drawGoal(ctx, state, 'sloop');
  drawBehaviour(ctx, 920, 72, 344, 110);

  // Headline: the wind is the mechanic, written as poetry; the subhead
  // carries the hard numbers and the cause -> effect.
  headline(ctx, 'THE WIND BENDS THE SHOT', 32, 208, 60);
  subhead(ctx, `HEEL ${state.heel}° · WIND ${state.wind} ${state.windSpeed} · SHOT BENDS ${shotBendDegrees(state.heel)}° — FIRE ON THE ROLL`, 32, 246, 24);

  // One dotted arc from the muzzle to the range rings, labelled on the curve.
  const pts = drawArc(ctx, MUZZLE_SAIL, RINGS_SAIL, state.heel);
  arcLabel(ctx, pts, 0.45, `RANGE ${CRIMSON_SLOOP.rangeNm} nm · ${state.ballsPerVolley} BALLS`);

  // The second sloop is a text pill on open water, never a drawn ship.
  drawSloopPill(ctx, SECOND_SLOOP.at[0], SECOND_SLOOP.at[1], secondSloopLines());

  // Compass rose + the wind block beside it (wind, beam reach, veer), on
  // its own parchment panel so the ink reads over the dark sea.
  drawCompass(ctx, 110, 660, 55, state);

  drawStorm(ctx, state);
  drawMiniChart(ctx, 984, 575, 280, 180, { title: 'CHART 2 OF 12 · F6' });
  drawGuns(ctx, state);
  drawControls(ctx);
  drawBottomBar(ctx, state);
}
