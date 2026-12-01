// render-battle.js — shot 3, the battle. The cargo dump is the whole shot:
// BEFORE (heel 20, wide) and AFTER (heel 9, on target) on one screen, one
// dotted arc to the burning enemy, and the damage sitting on her hull.
// The hero and the enemy are paintings; the game only inks the arc, the
// numbers and the panels over them.

import { COLORS, FONTS, panel, drawText, headline, subhead } from './theme.js';
import { MUZZLE_BATTLE, ENEMY_BATTLE } from './ship.js';
import { drawArc, arcLabel } from './arc.js';
import { drawBehaviour, drawShipPanel, drawBeforeAfter, drawDamage } from './panels.js';
import { drawBreadth, drawGoal, drawGuns, drawBottomBar, drawControls } from './hud.js';
import { vignette } from './sea.js';

/** Draw an image to cover the whole canvas (centre-cropped, no stretch). */
function cover(ctx, img, w, h) {
  const s = Math.max(w / img.naturalWidth, h / img.naturalHeight);
  const dw = img.naturalWidth * s;
  const dh = img.naturalHeight * s;
  ctx.drawImage(img, (w - dw) / 2, (h - dh) / 2, dw, dh);
}

/** One boarding button (GRAPPLE / FIRE / LET GO) with its key. */
function boardButton(ctx, x, y, w, h, name, key) {
  panel(ctx, x, y, w, h, { radius: 12 });
  drawText(ctx, name, x + w / 2, y + 24, {
    font: `bold 18px ${FONTS.body}`,
    color: COLORS.ink,
    align: 'center',
  });
  drawText(ctx, `[${key}]`, x + w / 2, y + h - 8, {
    font: `bold 13px ${FONTS.body}`,
    color: COLORS.red,
    align: 'center',
  });
}

/** Render shot 3 (BATTLE) onto ctx with the loaded background image. */
export function renderBattle(ctx, state, bg) {
  const W = 1280;
  const H = 800;
  cover(ctx, bg, W, H);
  vignette(ctx, W, H, 0.12);

  drawBreadth(ctx, state);
  drawGoal(ctx, state, 'sloop');
  drawShipPanel(ctx, 920, 72, 344, 132, state);

  headline(ctx, 'DUMP CARGO', 32, 195, 88);
  subhead(ctx, 'HEEL 20° TO 9° — THE SHOT FINDS HER', 32, 232, 24);

  drawBehaviour(ctx, 16, 280, 300, 110);
  drawBeforeAfter(ctx, 640, 250);

  // One dotted arc to the enemy, labelled with the shot and the range.
  const pts = drawArc(ctx, MUZZLE_BATTLE, ENEMY_BATTLE, state.heel);
  arcLabel(ctx, pts, 0.55, 'RUM SHOT · 271 m');
  drawDamage(ctx);

  drawGuns(ctx, state, 620);
  boardButton(ctx, 384, 692, 160, 40, 'GRAPPLE', '1');
  boardButton(ctx, 560, 692, 160, 40, 'FIRE', '2');
  boardButton(ctx, 736, 692, 160, 40, 'LET GO', '3');

  drawControls(ctx);
  drawBottomBar(ctx, state);
}
