// TIDEWRAKE v60 — render-sail (shot 1): the thesis. A ship under sail on a
// charted sea, crew/cargo panel, enemy sail on the horizon, cannon arc on the
// water (criterion 1, all four in one shot). v60: named-enemy pill, thicker arc,
// bolder breadth, HOLD & POWDER header.
import { T, panel, darkPill, text, font, sans } from './theme.js';
import { CANON } from './state.js';
import { drawArc, drawMuzzle, arcPoints } from './arc.js';
import { drawChart } from './chart.js';
import * as H from './hud.js';

export const MUZZLE = [367, 480];      // probe contract: arc starts at the painted muzzle
export const TARGET = [1030, 495];     // the Crimson Sloop, on the horizon

export function renderSail(ctx, S, feel, bg, layout) {
  // Painted sea + sky (the game draws its own AI backdrop; HUD is code).
  if (bg) ctx.drawImage(bg, 0, 0, 1280, 800);
  else { ctx.fillStyle = '#1a4a5e'; ctx.fillRect(0, 0, 1280, 800); }

  H.drawBreadth(ctx, S);
  H.drawGoal(ctx, S, 16, 72, 540, 64, 'GOAL ▶ SEA LORD 1/6 MORROW', 'SINK THE SLOOP 0/1', 'MORROW · 2,200 GOLD');
  H.drawBehaviour(ctx, 864, 72, 400, 96);

  // Headline (poetic mechanic) + subhead with the numbers. 84px so the probe's
  // headlinePx >= 80 holds and it reads at 300px.
  text(ctx, 'THE WIND BENDS THE SHOT', 640, 248, { f: font('bold', 84), fill: T.white, align: 'center', stroke: 'rgba(20,10,4,0.85)', lw: 8 });
  text(ctx, 'HEEL 14° · WIND NW 14 · SHOT BENDS 7° — FIRE ON THE ROLL', 640, 284, { f: font('bold', 28), fill: T.goldPale, align: 'center', stroke: 'rgba(20,10,4,0.85)', lw: 6 });

  // Range pill on the arc.
  panel(ctx, 500, 312, 280, 36, 18);
  text(ctx, 'RANGE 2.1 nm · 5 BALLS', 640, 336, { f: sans('bold', 16), fill: T.ink, align: 'center' });

  // v60 NEW — named enemy (INKWAKE: "SAIL HO! BRAN MOLLOCK"; quick-lark:
  // "IRONHOOK MALLORY"). Canon: the enemy IS the Crimson Sloop, 2.1 nm out.
  H.drawEnemyPill(ctx, 'SAIL HO! CRIMSON SLOOP · 2.1 nm', 880, 452, 360, 38);

  // Second sloop (holds fire, 3.4 nm) — kept clear of the chart below it.
  panel(ctx, 770, 530, 240, 56, 12);
  text(ctx, '2ND SLOOP', 890, 552, { f: sans('bold', 15), fill: T.ink, align: 'center' });
  text(ctx, '3.4 nm · HOLDS FIRE', 890, 574, { f: sans('bold', 13), fill: T.inkSoft, align: 'center' });

  // The arc itself (thicker chain in v60) + the live volley on it.
  drawArc(ctx, MUZZLE, TARGET, S.heel, { balls: 5, ballR: 8 });
  for (const sh of feel.shots) {
    if (sh.t < 0) continue;   // staggered ball, not launched yet
    const pts = arcPoints(MUZZLE, TARGET, 14);
    const idx = Math.min(pts.length - 1, Math.max(0, Math.floor(sh.t * (pts.length - 1))));
    const [x, y] = pts[idx];
    ctx.save();
    ctx.beginPath(); ctx.arc(x, y, 8, 0, Math.PI * 2);
    ctx.fillStyle = '#1c1c1c'; ctx.fill();
    ctx.strokeStyle = T.gold; ctx.lineWidth = 2; ctx.stroke();
    ctx.restore();
  }
  drawMuzzle(ctx, MUZZLE[0], MUZZLE[1], 1 - (feel.muzzleT || 0));

  H.drawWind(ctx, S, 16, 620);
  H.drawGuns(ctx, S, 390, 640, 560, 64);
  drawChart(ctx, 960, 590, 304, 160, { title: 'CHART 2 OF 12 · F6' });
  H.drawControls(ctx, 440, 718, 400);
  const bb = H.drawBottomBar(ctx, S);

  // Probe layout (the exact fields + coordinates the shoot-probe asserts).
  layout.ship = { bow: [367, 480] };
  layout.arc = { muzzle: [367, 480] };
  layout.behaviour = { x: 864, y: 72, w: 400, h: 96 };
  layout.bottomBar = { x: 16, y: 756, w: 1248, h: 32, text: bb.text };
  layout.sloop2 = { x: 770, y: 530, w: 240, h: 56 };
  layout.headline = 'THE WIND BENDS THE SHOT';
  layout.minimap = { x: 960, y: 590, w: 304, h: 160 };
  layout.enemyPill = { x: 880, y: 452, w: 360, h: 38, text: 'SAIL HO! CRIMSON SLOOP · 2.1 nm' };
  // No layout.island on purpose (probe asserts the painted ship is the hero).
  return layout;
}
