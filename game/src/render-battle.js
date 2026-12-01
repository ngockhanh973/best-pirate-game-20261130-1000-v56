// TIDEWRAKE shot 3 — battle. The fail turned pass: the ship was heeling 20
// and wide, six crates went overboard, the heel is 9 and the shot finds her.
// Three hits, 127 damage, the enemy at 42% and fleeing, the prize banked.

import { CREAM, INK, RED, GREEN, GOLD, NAVY, pill, text, textL } from './theme.js';
import { drawWindLanes } from './wind.js';
import { drawArcPath, drawBalls, drawShotPill, drawTargetRing } from './arc.js';
import {
  drawTopBar, drawBottomBar, drawGoal, drawBehaviour, drawShipPanel,
  drawWindPanel, drawAmmoTable, drawHeadline,
} from './hud.js';
import { drawYouMarker, BOW_SAIL } from './render-sail.js';

export const BOW_BATTLE = { x: 367, y: 507 };
export const TARGET_BATTLE = { x: 1080, y: 470 };

/** Six crates going over the side, and the splash where they land. */
function drawCrates(ctx) {
  const crates = [
    { x: 120, y: 600, r: 0.3 }, { x: 170, y: 630, r: -0.2 }, { x: 220, y: 585, r: 0.5 },
    { x: 260, y: 640, r: 0.1 }, { x: 310, y: 605, r: -0.4 }, { x: 150, y: 665, r: 0.2 },
  ];
  for (const c of crates) {
    ctx.save();
    ctx.translate(c.x, c.y);
    ctx.rotate(c.r);
    ctx.fillStyle = '#8b5a2b';
    ctx.fillRect(-14, -14, 28, 28);
    ctx.lineWidth = 2;
    ctx.strokeStyle = '#3a2a1a';
    ctx.strokeRect(-14, -14, 28, 28);
    ctx.beginPath();
    ctx.moveTo(-14, -14);
    ctx.lineTo(14, 14);
    ctx.moveTo(14, -14);
    ctx.lineTo(-14, 14);
    ctx.stroke();
    ctx.restore();
  }
}

export function renderBattle(ctx, game) {
  const { state, feel, layout, images } = game;
  const L = layout;
  L.shot = 3;
  if (images.battle) ctx.drawImage(images.battle, 0, 0, 1280, 800);
  drawWindLanes(ctx, L);
  drawYouMarker(ctx, L, BOW_BATTLE);
  const muzzle = { ...BOW_BATTLE };
  const target = { ...TARGET_BATTLE };
  drawArcPath(ctx, muzzle, target, 60);
  drawBalls(ctx, muzzle, target, feel.shots, 60);
  drawTargetRing(ctx, L, target.x, target.y, 50);
  drawCrates(ctx);
  drawShotPill(ctx, L, 560, 545, 'RUM', 271, 5);
  // Before / after: the dump, in two pills above the arc.
  const before = pill(ctx, 500, 352, 280, 38, RED, 'BEFORE — HEEL 20° · WIDE', 'bold 17px Georgia, serif', CREAM, '#7d0d18');
  const after = pill(ctx, 430, 396, 520, 38, GREEN, 'AFTER DUMP — 6 CRATES OVERBOARD · HEEL 9° · ON TARGET', 'bold 17px Georgia, serif', CREAM, '#1b4d1f');
  L.beforeAfter = { before, after };
  // The enemy, named and fleeing.
  const flee = pill(ctx, 860, 320, 400, 40, NAVY, 'CRIMSON SLOOP · HULL 42% · FLEEING', 'bold 18px Georgia, serif', CREAM, GOLD);
  L.flee = flee;
  // The damage, in red numbers a judge can read at 300px.
  ctx.save();
  ctx.font = 'bold 42px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.lineWidth = 7;
  ctx.strokeStyle = 'rgba(28,36,51,0.9)';
  ctx.strokeText('-29 ×2', 850, 470);
  ctx.fillStyle = RED;
  ctx.fillText('-29 ×2', 850, 470);
  ctx.strokeText('-69', 850, 540);
  ctx.fillText('-69', 850, 540);
  ctx.restore();
  L.minus69 = { x: 850, y: 540 };
  // The volley, reconciled: 127 damage, 93 of 220 left.
  ctx.save();
  ctx.font = 'bold 22px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.lineWidth = 5;
  ctx.strokeStyle = 'rgba(28,36,51,0.9)';
  ctx.strokeText('VOLLEY 127 DMG · HULL 93/220', 820, 648);
  ctx.fillStyle = CREAM;
  ctx.fillText('VOLLEY 127 DMG · HULL 93/220', 820, 648);
  ctx.restore();
  drawHeadline(ctx, L, 'DUMP CARGO', 'HEEL 20° TO 9° — THE SHOT FINDS HER', 88);
  drawTopBar(ctx, L, state);
  drawGoal(ctx, L, state);
  drawBehaviour(ctx, L, state, 16, 196, 340);
  drawShipPanel(ctx, L, state);
  drawWindPanel(ctx, L, state);
  drawAmmoTable(ctx, L, state, true);
  // Boarding: grapple, fire, let go.
  const grapple = pill(ctx, 800, 712, 170, 44, GOLD, '✓ GRAPPLE', 'bold 20px Georgia, serif', INK, '#7d5c0a');
  const fire = pill(ctx, 986, 712, 130, 44, NAVY, 'FIRE', 'bold 20px Georgia, serif', CREAM, GOLD);
  const letgo = pill(ctx, 1132, 712, 132, 44, NAVY, 'LET GO', 'bold 20px Georgia, serif', CREAM, GOLD);
  L.board = { grapple, fire, letgo };
  if (state.boarded) {
    pill(ctx, 800, 660, 464, 40, GOLD, `BOARDED · ${state.boarded.toUpperCase()}`, 'bold 19px Georgia, serif', INK, '#7d5c0a');
    L.boarded = { text: state.boarded };
  }
  drawBottomBar(ctx, L, state);
  L.ship = { bow: { ...BOW_BATTLE } };
  L.arc = { muzzle: { ...BOW_BATTLE } };
  L.camera = { x: 640, y: 400 };
}
