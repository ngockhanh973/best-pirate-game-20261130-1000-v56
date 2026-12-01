// render-battle.js — shot 3: the battle (DUMP CARGO, sink the sloop).
// The painting carries the hero and the red enemy. The code adds ONLY
// the HUD, the decisions, and the ONE dotted arc — never a flat ship,
// never a flat crate (the painting already has crates tumbling), never a
// second arc, never a code sloop. The BEFORE/AFTER pills are BOTH here,
// on one screen (v54's strength, restored): BEFORE — HEEL 20° · WIDE
// (red) and AFTER DUMP — HEEL 9° · ON TARGET (gold). The −69 sits ON the
// enemy's hull, where the balls hit — never floating in open sea.

import { drawWaves, drawGlitter } from './sea.js';
import { BATTLE_ARC, drawArc } from './arc.js';
import { drawBehaviourPanel, drawGunsLine, drawShipPanel } from './panels.js';
import { newLayout, drawHeadline, drawCommonHud, drawRedPill, drawGoldPill } from './hud.js';
import { drawBoardButtons } from './decisions.js';

// A damage number, drawn ON the enemy (not in open sea): big red numerals
// with a dark outline, so they read as a hit on the hull. Returns the box.
function drawDamage(ctx, text, x, y, size = 44) {
  ctx.save();
  ctx.font = `900 ${size}px Georgia, serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.lineWidth = 6;
  ctx.strokeStyle = 'rgba(20, 12, 4, 0.85)';
  ctx.strokeText(text, x, y);
  ctx.fillStyle = '#E84A3A';
  ctx.fillText(text, x, y);
  const w = ctx.measureText(text).width;
  ctx.restore();
  return { x: x - w / 2, y: y - size / 2, w, h: size, text };
}

// Draw the battle scene. `assets.battle` is the painted fight.
// Returns the layout (the probe reads it). No sloop, no flat crate.
export function renderBattle(ctx, state, assets, feel) {
  const layout = newLayout();
  // 1. The sky-sea gradient, then the painting (muzzle at (367, 507)).
  const sky = ctx.createLinearGradient(0, 0, 0, 800);
  sky.addColorStop(0, '#16324A');
  sky.addColorStop(0.42, '#E8873A');
  sky.addColorStop(0.55, '#0E2E38');
  sky.addColorStop(1, '#0A2530');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, 1280, 800);
  const img = assets.battle;
  ctx.drawImage(img, -35, 42, 1280 * 1.02, 720 * 1.02);
  // 2. The living sea, subtle, + the storm rain (fixed-pattern streaks,
  // slanted by the gusts — the same storm as the sail).
  ctx.save();
  ctx.globalAlpha = 0.3;
  drawWaves(ctx, state);
  drawGlitter(ctx, state);
  ctx.restore();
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
  // 3. The ONE dotted arc: muzzle ACROSS to the enemy's hull. No second
  // arc, no aim arc — the fired shot is the only line.
  drawArc(ctx, BATTLE_ARC.muzzle, BATTLE_ARC.target, BATTLE_ARC.lift, feel.shots || [], {
    color: '#F5E9C8',
    ringColor: '#F2C14E',
  });
  layout.ship = { bow: [367, 507] };
  layout.arc = { muzzle: [367, 507], target: BATTLE_ARC.target };
  // 4. The damage, ON the enemy: −69 on her hull (where the balls hit),
  // −29 ×2 just off her bow (the second volley). Never in open sea.
  layout.minus69 = drawDamage(ctx, '−69', 1010, 500, 46);
  layout.minus29 = drawDamage(ctx, '−29 ×2', 950, 452, 30);
  // 5. The headline: the dump is the story.
  layout.headline = drawHeadline(ctx, 'DUMP CARGO', 'HEEL 20° TO 9° — THE SHOT FINDS HER', 36, 96);
  // 6. The BEFORE/AFTER pills, BOTH on one screen — below the headline
  // and its subtitle (clear of both), above the arc: red BEFORE (wide,
  // heel 20) over gold AFTER (on target, heel 9).
  layout.before = drawRedPill(ctx, 'BEFORE — HEEL 20° · WIDE', 640, 224);
  layout.after = drawGoldPill(ctx, 'AFTER DUMP — HEEL 9° · ON TARGET', 640, 266);
  // 7. The behaviour panel (left, under the headline) + the ship panel
  // (top-right): the enemy's rules and our numbers, side by side.
  layout.behaviour = drawBehaviourPanel(ctx, 36, 240);
  layout.shipPanel = drawShipPanel(ctx, state, 940, 96);
  // 8. The guns line + the board buttons (the decision: GRAPPLE / FIRE /
  // LET GO). The guns line sits above the buttons, the control bar below.
  layout.guns = drawGunsLine(ctx, state, 390, 610, 500);
  const board = drawBoardButtons(ctx, state, 390, 652, 500, 56);
  layout.board = board.board;
  layout.grapple = board.grapple;
  layout.fire = board.fire;
  layout.letgo = board.letgo;
  // The GRAPPLED pill: when the player grapples (key 1), a gold pill in
  // the open sea (left, clear of the arc and the panels) says so. The
  // probe reads layout.boarded for the live-path check.
  if (state.boarded === 'grapple') {
    layout.boarded = drawGoldPill(ctx, '⚓ GRAPPLED — BOARDING', 200, 580);
  }
  // 9. The common frame (breadth, goal, bottom, control).
  const common = drawCommonHud(ctx, state);
  layout.breadth = common.breadth;
  layout.goal = common.goal;
  layout.bottomBar = common.bottomBar;
  layout.control = common.control;
  // NO layout.sloop, NO layout.sloop2 in the battle: the painted enemy
  // IS the crimson sloop, and no code sloop is drawn. The probe requires
  // both absent here.
  layout.camera = { x: 640, y: 400 };
  return layout;
}
