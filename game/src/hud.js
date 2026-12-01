// TIDEWRAKE v59 — hud: the shared HUD pieces that appear on more than one
// shot, drawn the same way everywhere so the four screenshots read as one
// game. Top breadth bar (two rows), goal chain panel, ship panel, bottom
// status bar, the control hint (on a dark pill so it reads over the sea),
// and the enemy behaviour panel.

import { C, F, panel, darkPill, bar, text } from './theme.js';

// Two-row breadth bar across the top: LEG · PORTS · QUESTS · SEA LORDS,
// then ISLES · CAPTAINS · PRIZES · KILLS. Numbers come from the state.
export function drawBreadth(ctx, state) {
  const row1 = `LEG ${state.leg} · PORTS ${state.ports}/6 · QUESTS 3/9 · SEA LORDS 1/6`;
  const row2 = `ISLES 2/12 · CAPTAINS 1/18 · PRIZES ${state.kills} · KILLS ${state.kills}`;
  panel(ctx, 16, 8, 1248, 56, 10);
  text(ctx, row1, 640, 32, F.bodyBold, C.ink, 'center');
  text(ctx, row2, 640, 54, F.bodyBold, C.ink, 'center');
  return { x: 16, y: 8, w: 1248, h: 56 };
}

// Goal chain (top-left): title + progress bar + NOW / NEXT line.
export function drawGoal(ctx, title, nowText, frac) {
  panel(ctx, 16, 72, 524, 64, 10);
  text(ctx, title, 30, 96, F.title, C.ink, 'left');
  bar(ctx, 448, 82, 76, 12, frac);
  text(ctx, nowText, 30, 120, F.smallBold, C.inkSoft, 'left');
  return { x: 16, y: 72, w: 524, h: 64 };
}

// Ship panel (top-right): LANTERNDUSK + hull / cargo / powder / speed.
export function drawShipPanel(ctx, state) {
  panel(ctx, 905, 72, 359, 128, 10);
  text(ctx, 'LANTERNDUSK', 925, 96, F.titleRed, C.red, 'left');
  text(ctx, `HULL ${state.hull}%`, 925, 120, F.bodyBold, C.ink, 'left');
  text(ctx, `CACAO ${state.cacao}`, 925, 144, F.bodyBold, C.ink, 'left');
  text(ctx, `POWDER ${state.powder} VOLLEYS`, 925, 168, F.bodyBold, C.ink, 'left');
  text(ctx, `SPEED ${state.speed.toFixed(1)} kt`, 925, 192, F.bodyBold, C.ink, 'left');
  return { x: 905, y: 72, w: 359, h: 128 };
}

// Bottom status bar: ballast · heel · wind · gold · hull. Returns its text
// so the probe can check it.
export function drawBottomBar(ctx, state) {
  const gold = state.gold.toLocaleString('en-US');
  const txt = `BALLAST ${state.ballast}t · HEEL ${state.heel}° · WIND ${state.wind} · GOLD ${gold} · HULL ${state.hull}%`;
  panel(ctx, 16, 760, 1248, 30, 8);
  text(ctx, txt, 640, 781, F.bodyBold, C.ink, 'center');
  return { x: 16, y: 760, w: 1248, h: 30, text: txt };
}

// Control hint, centred, on a dark pill so it reads over the sea.
// (v58 drew it bare and it washed out on the waves.)
export function drawControls(ctx, y = 736) {
  const label = 'WASD HELM · SPACE FIRE · C DUMP · 1/2/3 BOARD';
  ctx.save();
  ctx.font = F.smallBold;
  const w = ctx.measureText(label).width + 36;
  ctx.restore();
  const x = 640 - w / 2;
  darkPill(ctx, x, y, w, 24, 0.62);
  text(ctx, label, 640, y + 17, F.smallBold, C.white, 'center');
  return { x, y, w, h: 24 };
}

// Enemy behaviour panel. The fourth line is optional: battle adds the
// enemy's current hull so the panel says what is happening now, not just
// the standing orders.
export function drawBehaviour(ctx, x, y, extraLine = null) {
  const h = extraLine ? 124 : 100;
  panel(ctx, x, y, 296, h, 10);
  text(ctx, 'ENEMY BEHAVIOUR', x + 16, y + 22, F.titleRed, C.red, 'left');
  text(ctx, 'CLOSES INSIDE 5.0 NM', x + 16, y + 44, F.bodyBold, C.ink, 'left');
  text(ctx, 'ATTACKS INSIDE 2.5 NM', x + 16, y + 66, F.bodyBold, C.ink, 'left');
  text(ctx, 'FLEES BELOW 50% HULL', x + 16, y + 88, F.bodyBold, C.ink, 'left');
  if (extraLine) text(ctx, extraLine, x + 16, y + 110, F.bodyBold, C.red, 'left');
  return { x, y, w: 296, h };
}

// Second-sloop pill: the threat on the horizon that holds fire.
export function drawSloop2(ctx, x, y) {
  panel(ctx, x, y, 176, 52, 10);
  text(ctx, '2ND SLOOP', x + 88, y + 22, F.bodyBold, C.ink, 'center');
  text(ctx, '3.4 nm · HOLDS FIRE', x + 88, y + 42, F.small, C.inkSoft, 'center');
  return { x, y, w: 176, h: 52 };
}
