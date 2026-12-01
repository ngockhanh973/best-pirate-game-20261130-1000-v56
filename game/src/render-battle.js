// TIDEWRAKE v59 — render-battle: shot 3, the climax. DUMP CARGO: the
// leg's before/after in one frame — heel 20° wide, dump six crates, heel
// 9° on target. The broadside is live (arc + balls + flash + smoke), the
// enemy sloop takes −69 and −29 ×2, and the boarding choice waits below.
//
// v59 changes vs v58: the behaviour panel gains a fourth line — the
// enemy's hull right now (42% · FLEEING) — so the panel says what is
// happening in this battle, not just the standing orders. The control
// hint sits on a dark pill.

import { C, F, panel, goldPill, text, textStroke } from './theme.js';
import { drawBreadth, drawGoal, drawShipPanel, drawBottomBar, drawControls, drawBehaviour } from './hud.js';
import { drawArc, MUZZLE } from './arc.js';

export function renderBattle(ctx, game) {
  const s = game.state;
  const L = game.layout;
  ctx.drawImage(game.images.battle, 0, 0, 1280, 800);

  drawBreadth(ctx, s);
  drawGoal(ctx, 'GOAL ▶ SEA LORD 1/6 MORROW', 'NOW: SINK THE SLOOP 1/1 · NEXT: PRIZE 1,400 GOLD', 1);
  L.shipPanel = drawShipPanel(ctx, s);

  // Headline at 76px centred on 620 (not 84px on 640): the 84px "O"
  // reached the ship panel and covered POWDER / SPEED.
  textStroke(ctx, 'DUMP CARGO', 620, 205, F.headlineBig, C.white, 'center');
  textStroke(ctx, 'HEEL 20° TO 9° — THE SHOT FINDS HER', 620, 242, F.subhead, C.goldPale, 'center');
  L.headline = 'DUMP CARGO';
  L.headlinePx = 100;

  // Before / after pills: the fail and the fix, stacked under the headline.
  ctx.save();
  ctx.beginPath();
  ctx.roundRect(522, 256, 196, 30, 15);
  ctx.fillStyle = C.red;
  ctx.fill();
  ctx.restore();
  text(ctx, 'BEFORE — HEEL 20° · WIDE', 620, 277, F.bodyBold, C.white, 'center');
  ctx.save();
  ctx.beginPath();
  ctx.roundRect(488, 292, 264, 30, 15);
  ctx.fillStyle = C.goldBright;
  ctx.fill();
  ctx.restore();
  text(ctx, 'AFTER DUMP — HEEL 9° · ON TARGET', 620, 313, F.bodyBold, C.ink, 'center');
  L.beforeAfter = { x: 488, y: 256, w: 264, h: 66 };

  // Behaviour, left, with the enemy's hull now (battle-specific).
  L.behaviour = drawBehaviour(ctx, 16, 276, 'ENEMY HULL 42% · FLEEING');

  L.ship = { bow: [MUZZLE.battle[0], MUZZLE.battle[1]] };
  L.arc = { muzzle: [MUZZLE.battle[0], MUZZLE.battle[1]] };
  drawArc(ctx, game.feel, game.now, 'battle');

  // Arc label + damage numbers, in the open sea right of the arc.
  panel(ctx, 672, 434, 176, 32, 16);
  text(ctx, 'RUM SHOT · 271 m', 760, 456, F.bodyBold, C.ink, 'center');
  L.arcLabel = { x: 672, y: 434, w: 176, h: 32 };
  textStroke(ctx, '−29 ×2', 940, 468, "bold 38px Georgia, 'DejaVu Serif', serif", C.redBright, 'center');
  textStroke(ctx, '−69', 1000, 512, "bold 52px Georgia, 'DejaVu Serif', serif", C.redBright, 'center');
  L.minus69 = { x: 1000, y: 512 };

  // Guns pill.
  panel(ctx, 330, 610, 620, 68, 12);
  text(ctx, '5 BALLS / VOLLEY · RELOAD 4.1s · POWDER FOR 6 VOLLEYS', 640, 638, F.bodyBold, C.ink, 'center');
  text(ctx, 'ROUND 20 · RUM 6 · CHAIN 8 · CREW 24 · SAILS 8 · GUNS 10 · REPAIR 6', 640, 664, F.body, C.inkSoft, 'center');

  // Boarding: three choices, keys 1/2/3.
  const labels = ['GRAPPLE', 'FIRE', 'LET GO'];
  const keys = ['[1]', '[2]', '[3]'];
  L.board = { x: 410, y: 686, w: 460, h: 44 };
  L.grapple = { x: 410, y: 686, w: 140, h: 44 };
  L.fire = { x: 570, y: 686, w: 140, h: 44 };
  L.letgo = { x: 730, y: 686, w: 140, h: 44 };
  for (let i = 0; i < 3; i++) {
    const x = 410 + i * 160;
    panel(ctx, x, 686, 140, 44, 10);
    text(ctx, labels[i], x + 70, 706, F.bodyBig, C.ink, 'center');
    text(ctx, keys[i], x + 70, 724, F.small, C.red, 'center');
  }

  // After a boarding key, the chosen move shows as a struck pill over its
  // button (the probe reads layout.boarded).
  if (s.boarded) {
    const idx = ['grapple', 'fire', 'letgo'].indexOf(s.boarded);
    const bx = 410 + idx * 160;
    ctx.save();
    ctx.beginPath();
    ctx.roundRect(bx, 686, 140, 44, 10);
    ctx.fillStyle = C.red;
    ctx.fill();
    ctx.restore();
    const done = ['✓ GRAPPLED', '✓ FIRING', '✓ LET GO'][idx];
    text(ctx, done, bx + 70, 714, F.bodyBold, C.white, 'center');
    L.boarded = { x: bx, y: 686, w: 140, h: 44, move: s.boarded };
  }

  drawControls(ctx, 734);
  L.bottomBar = drawBottomBar(ctx, s);
}
