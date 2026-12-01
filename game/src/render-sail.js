// TIDEWRAKE v59 — render-sail: shot 1, the thesis. The painted ship
// (bg-sail.png) is the hero — no code ship is drawn over it. The code adds
// the HUD: poetic headline, goal chain, breadth, wind, guns, chart, and
// the thick cannon arc from the painted muzzle to the enemy sloop.
//
// v59 changes vs v58: the arc is a thick gold curve with a white core
// (not just dots); the control hint sits on a dark pill so it reads over
// the sea; the chart's YOU label is clear of GULLREST.

import { C, F, panel, darkPill, text, textStroke } from './theme.js';
import { drawBreadth, drawGoal, drawBottomBar, drawControls, drawBehaviour, drawSloop2 } from './hud.js';
import { drawArc, MUZZLE } from './arc.js';
import { drawChart } from './chart.js';

export function renderSail(ctx, game) {
  const s = game.state;
  const L = game.layout;
  ctx.drawImage(game.images.sail, 0, 0, 1280, 800);

  drawBreadth(ctx, s);
  drawGoal(ctx, 'GOAL ▶ SEA LORD 1/6 MORROW', 'NOW: SINK THE SLOOP 0/1 · NEXT: MORROW · 2,200 GOLD', 0);
  L.behaviour = drawBehaviour(ctx, 905, 72);

  // Headline: the wind bends the shot. Big, stroked, centred.
  // (baseline 226: clears the behaviour panel's last line at y~160.)
  textStroke(ctx, 'THE WIND BENDS THE SHOT', 640, 226, F.headline, C.white, 'center');
  textStroke(ctx, 'HEEL 14° · WIND NW 14 · SHOT BENDS 7° — FIRE ON THE ROLL', 640, 260, F.subhead, C.goldPale, 'center');
  L.headline = 'THE WIND BENDS THE SHOT';
  L.headlinePx = 84;

  // The painted ship's muzzle is the arc's origin (fixed by the painting).
  L.ship = { bow: [MUZZLE.sail[0], MUZZLE.sail[1]] };
  L.arc = { muzzle: [MUZZLE.sail[0], MUZZLE.sail[1]] };
  drawArc(ctx, game.feel, game.now, 'sail');

  // Arc label, on a cream pill above the arc's belly.
  panel(ctx, 540, 318, 300, 32, 16);
  text(ctx, 'RANGE 2.1 nm · 5 BALLS', 690, 340, F.bodyBold, C.ink, 'center');
  L.arcLabel = { x: 540, y: 318, w: 300, h: 32 };

  L.sloop2 = drawSloop2(ctx, 812, 556);

  // Wind: compass rose + wind panel + storm banner (bottom-left).
  // Wind panel narrowed (w 232) so the guns pill no longer covers it.
  drawCompass(ctx, 100, 660);
  panel(ctx, 168, 612, 232, 88, 10);
  text(ctx, 'WIND NW 14', 184, 640, F.bodyBig, C.ink, 'left');
  text(ctx, 'BEAM REACH · 9.2 kn', 184, 666, F.bodyBold, C.ink, 'left');
  text(ctx, 'VEERS IN 18 h', 184, 690, F.body, C.inkSoft, 'left');
  darkPill(ctx, 15, 714, 224, 30, 0.7);
  text(ctx, 'STORM NE · GUSTS 26 KT', 127, 734, F.smallBold, '#ffb3a0', 'center');

  // Guns pill (bottom-centre): volley + ammo + crew by role.
  // Moved right (x 415) and narrowed (w 540) to clear the wind panel
  // and the chart; second line set smaller so it fits.
  panel(ctx, 415, 664, 540, 68, 12);
  text(ctx, '5 BALLS / VOLLEY · RELOAD 3.6s · POWDER FOR 8 VOLLEYS', 685, 692, F.bodyBold, C.ink, 'center');
  text(ctx, 'ROUND 20 · RUM 6 · CHAIN 8 · CREW 24 · SAILS 8 · GUNS 10 · REPAIR 6', 685, 718, F.small, C.inkSoft, 'center');

  // Chart (bottom-right).
  drawChart(ctx, 970, 590, 294, 170, 'CHART 2 OF 12 · F6');
  L.minimap = { x: 970, y: 590, w: 294, h: 170 };

  drawControls(ctx, 736);
  L.bottomBar = drawBottomBar(ctx, s);
}

// Compass rose: dark face, cream ring, N/E/S/W, gold needle to NW.
function drawCompass(ctx, cx, cy) {
  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, 52, 0, Math.PI * 2);
  ctx.fillStyle = C.tealDark;
  ctx.fill();
  ctx.lineWidth = 3;
  ctx.strokeStyle = C.gold;
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(cx, cy, 44, 0, Math.PI * 2);
  ctx.lineWidth = 1;
  ctx.strokeStyle = 'rgba(247,236,210,0.5)';
  ctx.stroke();
  text(ctx, 'N', cx, cy - 30, F.smallBold, C.white, 'center');
  text(ctx, 'S', cx, cy + 38, F.smallBold, C.white, 'center');
  text(ctx, 'W', cx - 34, cy + 5, F.smallBold, C.white, 'center');
  text(ctx, 'E', cx + 34, cy + 5, F.smallBold, C.white, 'center');
  // Needle to NW (up-left), gold, with a red tail.
  ctx.beginPath();
  ctx.moveTo(cx, cy);
  ctx.lineTo(cx - 26, cy - 26);
  ctx.lineTo(cx - 8, cy - 2);
  ctx.closePath();
  ctx.fillStyle = C.goldBright;
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(cx, cy);
  ctx.lineTo(cx + 26, cy + 26);
  ctx.lineTo(cx + 8, cy + 2);
  ctx.closePath();
  ctx.fillStyle = C.redBright;
  ctx.fill();
  ctx.beginPath();
  ctx.arc(cx, cy, 5, 0, Math.PI * 2);
  ctx.fillStyle = C.cream;
  ctx.fill();
  ctx.restore();
}
