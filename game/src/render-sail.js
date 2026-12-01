// TIDEWRAKE v61 — shot 1: sail. The thesis shot.
// A ship under sail on a charted sea, the gold arc to the Crimson Sloop,
// the wind read, the crew and hold, and a big light chart. The enemy label
// sits in the sky ABOVE her sails (never on her hull), the target ring
// sits on her alone, and the arc's gold balls cannot be mistaken for the
// painted sea's black dots.
import { W, H, panel, darkPanel, txt, headline, goldline, INK, CREAM, GOLD, NAVY } from './theme.js';
import { drawTopStrip, drawGoal, drawBehaviour, drawGunsPanel, drawFooter, drawStormPill } from './hud.js';
import { drawWindPanel, shotBend } from './wind.js';
import { drawArc, drawTargetRing, drawSmoke } from './arc.js';
import { drawChart } from './chart.js';

export function renderSail(ctx, game) {
  const { state: s, assets, feel } = game;
  ctx.drawImage(assets.sail, 0, 0, W, H);
  const layout = {};
  layout.topStrip = drawTopStrip(ctx, s);
  layout.goal = drawGoal(ctx, s, 16, 76, 480);
  layout.behaviour = drawBehaviour(ctx, s, 784, 76, 480);
  layout.storm = drawStormPill(ctx, s, 16, 168);

  headline(ctx, 'THE WIND BENDS THE SHOT', 640, 270, 84);
  layout.headline = { text: 'THE WIND BENDS THE SHOT', x: 90, y: 196, w: 1100, h: 84, px: 84 };
  goldline(ctx, `HEEL ${s.heel}° · WIND ${s.wind} · SHOT BENDS ${shotBend(s.heel)}° — FIRE ON THE ROLL`, 640, 306, 28);

  // Range pill, centred under the subtitle, clear of the arc's apex.
  darkPanel(ctx, 490, 322, 300, 38, { r: 19 });
  txt(ctx, 'RANGE 2.1 nm · 5 BALLS', 640, 347, 17, CREAM, '"Trebuchet MS", Verdana, sans-serif', 'center', 'bold');
  layout.range = { x: 490, y: 322, w: 300, h: 38 };

  // The gold arc, mid-volley, and the ring on the enemy alone.
  layout.arc = drawArc(ctx, 'sail', feel.shots);
  drawSmoke(ctx, feel.smoke);
  layout.targetRing = drawTargetRing(ctx, 'sail');

  // Rum-shot pill BELOW the arc, never on it.
  panel(ctx, 610, 498, 180, 34, { r: 17 });
  txt(ctx, 'RUM SHOT · 271 m', 700, 521, 16, INK, '"Trebuchet MS", Verdana, sans-serif', 'center', 'bold');
  layout.rumShot = { x: 610, y: 498, w: 180, h: 34 };

  // Enemy label in the sky above her sails, with a pointer down to her.
  darkPanel(ctx, 940, 330, 280, 40, { r: 20 });
  txt(ctx, 'SAIL HO! CRIMSON SLOOP · 2.1 nm', 1080, 356, 16, CREAM, '"Trebuchet MS", Verdana, sans-serif', 'center', 'bold');
  ctx.fillStyle = GOLD;
  ctx.beginPath();
  ctx.moveTo(1068, 372);
  ctx.lineTo(1092, 372);
  ctx.lineTo(1080, 388);
  ctx.closePath();
  ctx.fill();
  layout.sailHo = { x: 940, y: 330, w: 280, h: 40 };

  // The second sloop, holding fire off-screen: a pill in open sea.
  panel(ctx, 690, 548, 210, 54, { r: 10 });
  txt(ctx, '2ND SLOOP', 795, 570, 17, INK, '"Trebuchet MS", Verdana, sans-serif', 'center', 'bold');
  txt(ctx, '3.4 nm · HOLDS FIRE', 795, 592, 15, INK, '"Trebuchet MS", Verdana, sans-serif', 'center');
  layout.sloop2 = { x: 690, y: 548, w: 210, h: 54 };

  layout.wind = drawWindPanel(ctx, s, 16, 630, 360, 110);
  layout.guns = drawGunsPanel(ctx, s, 388, 630, 504);
  layout.minimap = drawChart(ctx, 904, 560, 360, 184, s);
  layout.bottomBar = drawFooter(ctx, s);
  layout.bottomBar.text = `BALLAST ${s.ballast}t · HEEL ${s.heel}° · WIND ${s.wind} · GOLD ${s.gold.toLocaleString('en-US')} · HULL ${s.hull}%`;
  layout.ship = { bow: { x: 367, y: 480 } };
  layout.camera = { x: 640, y: 400 };
  game.layout = layout;
}
