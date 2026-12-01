// TIDEWRAKE v61 — shot 3: battle. The failure-then-fix shot.
// The dump is the story, told as before/after: BEFORE heel 20° wide,
// AFTER 6 crates overboard, heel 9°, on target. The volley's damage
// reconciles in the open (127 on a 220 hull is 42%), the reload carries
// its reason (hull 31% costs +0.5s), and the boarding choice is three
// real buttons — GRAPPLE already chosen here.
import { W, H, panel, darkPanel, txt, headline, goldline, INK, CREAM, GOLD, NAVY, RED } from './theme.js';
import { drawTopStrip, drawGoal, drawBehaviour, drawGunsPanel, drawFooter, drawShipPanel } from './hud.js';
import { drawWindPanel } from './wind.js';
import { drawArc, drawTargetRing, drawDamage, drawSmoke } from './arc.js';

export function renderBattle(ctx, game) {
  const { state: s, assets, feel } = game;
  ctx.drawImage(assets.battle, 0, 0, W, H);
  const layout = {};
  layout.topStrip = drawTopStrip(ctx, s);
  layout.goal = drawGoal(ctx, s, 16, 76, 480);
  layout.shipPanel = drawShipPanel(ctx, s, 784, 76, 480);

  headline(ctx, 'DUMP CARGO', 640, 260, 84);
  layout.headline = { text: 'DUMP CARGO', x: 365, y: 186, w: 550, h: 84, px: 84 };
  goldline(ctx, 'HEEL 20° TO 9° — THE SHOT FINDS HER', 640, 296, 28);

  // Before / after, above the arc's peak so neither pill touches it.
  darkPanel(ctx, 430, 312, 420, 38, { r: 19, fill: '#5a1f1a', border: '#d9a441' });
  txt(ctx, 'BEFORE — HEEL 20° · WIDE', 640, 338, 17, CREAM, '"Trebuchet MS", Verdana, sans-serif', 'center', 'bold');
  layout.before = { x: 430, y: 312, w: 420, h: 38 };
  darkPanel(ctx, 410, 356, 460, 38, { r: 19, fill: '#8a6d2b', border: GOLD });
  txt(ctx, 'AFTER DUMP — 6 CRATES OVERBOARD · HEEL 9° · ON TARGET', 640, 382, 16, CREAM, '"Trebuchet MS", Verdana, sans-serif', 'center', 'bold');
  layout.after = { x: 410, y: 356, w: 460, h: 38 };

  layout.arc = drawArc(ctx, 'battle', feel.shots);
  drawSmoke(ctx, feel.smoke);
  layout.targetRing = drawTargetRing(ctx, 'battle');
  layout.minus69 = drawDamage(ctx, 'battle');

  // Enemy label, above her sails, clear of the ring below it and of the
  // BEFORE pill to its left.
  darkPanel(ctx, 860, 300, 400, 40, { r: 20 });
  txt(ctx, `CRIMSON SLOOP · HULL ${s.enemyHull}% · FLEEING`, 1060, 326, 17, CREAM, '"Trebuchet MS", Verdana, sans-serif', 'center', 'bold');
  layout.enemyPill = { x: 860, y: 300, w: 400, h: 40 };

  // Behaviour on the left, over the rigging as before — the ship's hull
  // and muzzle stay visible below it.
  layout.behaviour = drawBehaviour(ctx, s, 16, 300, 300);

  // Rum-shot pill below the arc's midsection, in open sea.
  panel(ctx, 610, 480, 180, 34, { r: 17 });
  txt(ctx, 'RUM SHOT · 271 m', 700, 503, 16, INK, '"Trebuchet MS", Verdana, sans-serif', 'center', 'bold');
  layout.rumShot = { x: 610, y: 480, w: 180, h: 34 };

  layout.wind = drawWindPanel(ctx, s, 16, 630, 360, 110);
  layout.guns = drawGunsPanel(ctx, s, 388, 596, 504);

  // Boarding: three real buttons; GRAPPLE is the chosen one here.
  const moves = [
    { key: 'grapple', label: 'GRAPPLE', hint: '[1]' },
    { key: 'fire', label: 'FIRE', hint: '[2]' },
    { key: 'letgo', label: 'LET GO', hint: '[3]' },
  ];
  layout.board = {};
  moves.forEach((m, i) => {
    const x = 400 + i * 165;
    const chosen = s.boarded === m.key;
    darkPanel(ctx, x, 712, 150, 36, {
      r: 10,
      fill: chosen ? '#8a6d2b' : NAVY,
      border: chosen ? GOLD : '#6b4f2a',
    });
    txt(ctx, chosen ? `✓ ${m.label}` : m.label, x + 75, 736, 17, CREAM, '"Trebuchet MS", Verdana, sans-serif', 'center', 'bold');
    layout.board[m.key] = { x, y: 712, w: 150, h: 36 };
  });
  if (s.boarded) layout.boarded = layout.board[s.boarded];

  layout.bottomBar = drawFooter(ctx, s);
  layout.bottomBar.text = `BALLAST ${s.ballast}t · HEEL ${s.heel}° · WIND ${s.wind} · GOLD ${s.gold.toLocaleString('en-US')} · HULL ${s.hull}%`;
  layout.ship = { bow: { x: 367, y: 507 } };
  layout.camera = { x: 640, y: 400 };
  game.layout = layout;
}
