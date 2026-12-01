// Shot 3 — DUMP CARGO. The climax, per target 3: the ship heeled left
// (moved to the left so the centre-bottom is open sea), the broadside
// firing (arc + volley + flash), crates tumbling off the deck, the ship
// panel in open sea middle-bottom, "−69" / "−29 ×2" in open sea at x~880
// (clear of ship, sails and smoke — gap 5), and the BOARD HER? bar with
// three real choices at the bottom. No HUD, no chart, no compass, no
// island here: the target keeps this shot to the battle itself.
import { SHIP_NAME, CANON } from './state.js';
import { PALETTE, headline, label, pill, rr } from './theme.js';
import { drawSea } from './sea.js';
import { drawRain, drawLightning } from './storm.js';
import { drawShip } from './ship.js';
import { drawSloop } from './sloop.js';
import { drawArc } from './arc.js';
import { drawCrates } from './crates.js';
import { drawBurst, drawVolley } from './feel.js';

// Ship panel in open sea (target 3): name, gold, hull bar, cargo, ports.
function shipPanel(ctx, state) {
  const x = 520, y = 560, w = 280, h = 155;
  ctx.save();
  rr(ctx, x, y, w, h, 12);
  ctx.fillStyle = PALETTE.cream;
  ctx.fill();
  ctx.lineWidth = 3;
  ctx.strokeStyle = PALETTE.ink;
  ctx.stroke();
  ctx.fillStyle = PALETTE.ink;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  ctx.font = 'bold 26px Georgia, serif';
  ctx.fillText(SHIP_NAME, x + 16, y + 30);
  ctx.font = 'bold 22px Georgia, serif';
  ctx.fillStyle = PALETTE.goldDeep;
  ctx.fillText(`GOLD ${state.gold.toLocaleString('en-US')}`, x + 16, y + 58);
  const bw = 248, bx = x + 16, by = y + 68;
  ctx.fillStyle = '#FFF8E6';
  rr(ctx, bx, by, bw, 14, 4);
  ctx.fill();
  ctx.strokeStyle = PALETTE.ink;
  ctx.lineWidth = 1.5;
  ctx.stroke();
  ctx.fillStyle = PALETTE.crimson;
  const fillW = Math.max(8, (bw - 4) * (state.hull / 100));
  rr(ctx, bx + 2, by + 2, fillW, 10, 3);
  ctx.fill();
  ctx.fillStyle = PALETTE.crimson;
  ctx.font = 'bold 20px Georgia, serif';
  ctx.fillText(`HULL ${state.hull}%`, x + 16, y + 100);
  ctx.fillStyle = PALETTE.ink;
  ctx.font = 'bold 14px Georgia, serif';
  ctx.fillText(`CACAO ${state.cacao} · POWDER ${state.powder} · CREW ${state.crew}`, x + 16, y + 124);
  ctx.fillText(`PORTS ${state.ports}/6 · BALLAST ${state.ballast}t/${CANON.ballastMax}t`, x + 16, y + 144);
  ctx.restore();
  return { x, y, w, h };
}

// BOARD HER? bar: three real choices (keys 1/2/3 in battle) + the stats.
function boardingBar(ctx, state) {
  const cy = 745;
  const out = {};
  out.board = pill(ctx, 120, cy, 'BOARD HER?', {
    fill: '#14202C', color: PALETTE.gold, stroke: PALETTE.gold, size: 24, h: 44,
  });
  out.grapple = pill(ctx, 300, cy, '[1] GRAPPLE', { size: 19, h: 40 });
  out.fire = pill(ctx, 465, cy, '[2] FIRE', { size: 19, h: 40 });
  out.letgo = pill(ctx, 625, cy, '[3] LET HER GO', { size: 19, h: 40 });
  out.stats = pill(ctx, 1005, cy,
    `HEEL ${state.heel}° · SPEED ${state.speed.toFixed(1)} kn · WIND ${state.wind} kt · RELOAD ${state.reload.toFixed(1)}s · KILLS ${state.kills}`,
    { size: 16, h: 40 });
  return out;
}

export function renderBattle(ctx, game) {
  const { state, time, layout } = game;
  drawSea(ctx, 1280, 800, time, state.seed, state.phase);
  drawRain(ctx, 1280, 800, time, 70);
  drawLightning(ctx, 1008, 160, time);
  const { x: ox, y: oy } = game.offset;
  ctx.save();
  ctx.translate(ox, oy);
  layout.ship = drawShip(ctx, 200, 560, state.heel, 1);
  const muzzle = layout.ship.bow;
  layout.arc = drawArc(ctx, muzzle, [690, 330], state.heel);
  layout.sloop = drawSloop(ctx, 880, 430, 1.0, 'crimson');
  label(ctx, 'CRIMSON SLOOP', 880, 478, 20, PALETTE.white, 'center');
  layout.sloop2 = drawSloop(ctx, 1130, 230, 0.75, 'black');
  label(ctx, '2ND SLOOP 3.4 nm', 1130, 270, 19, PALETTE.white, 'center');
  label(ctx, 'HOLDS FIRE', 1130, 294, 19, PALETTE.white, 'center');
  drawVolley(ctx, game.feel);
  for (const b of game.feel.bursts) drawBurst(ctx, b);
  // Crates tumbling off the deck, in the water at the ship's side.
  layout.crates = drawCrates(ctx, 15, 650, 6, 44);
  ctx.restore();
  layout.headline = headline(ctx, 'DUMP CARGO', 700, 92, 74, PALETTE.cream);
  layout.struck = pill(ctx, 700, 140, 'STRUCK — FLEEING · PRIZE +1,400g', {
    fill: '#14202C', color: PALETTE.gold, stroke: PALETTE.gold, size: 20, h: 38,
  });
  layout.dump = pill(ctx, 700, 190, 'DUMP → HEEL 20° to 9° · SPEED 7.8 to 8.4 kn', {
    fill: '#14202C', color: PALETTE.cream, stroke: PALETTE.gold, size: 20, h: 38,
  });
  layout.shipPanel = shipPanel(ctx, state);
  // Damage numbers in open sea at x~880, clear of ship, sails and smoke.
  ctx.save();
  ctx.font = 'bold 64px Georgia, serif';
  ctx.fillStyle = PALETTE.crimson;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'alphabetic';
  ctx.shadowColor = 'rgba(0,0,0,0.6)';
  ctx.shadowBlur = 6;
  ctx.fillText('−69', 890, 590);
  ctx.font = 'bold 40px Georgia, serif';
  ctx.fillText('−29 ×2', 890, 650);
  ctx.restore();
  layout.minus69 = { x: 824, y: 530, w: 132, h: 64 };
  layout.minus29 = { x: 824, y: 614, w: 132, h: 40 };
  layout.enemyHull = pill(ctx, 1100, 608, 'ENEMY HULL 42%', { size: 19, h: 38 });
  Object.assign(layout, boardingBar(ctx, state));
  // Boarding feedback (after a 1/2/3 choice in battle).
  if (state.boarded === 'grapple') {
    layout.boarded = pill(ctx, 640, 420, 'GRAPPLED — BOARDING!', {
      fill: PALETTE.gold, color: PALETTE.ink, stroke: PALETTE.goldDeep, size: 22, h: 40,
    });
  } else if (state.boarded === 'letgo') {
    layout.boarded = pill(ctx, 640, 420, 'LET HER GO — SHE WILL BE BACK', {
      fill: PALETTE.cream, color: PALETTE.ink, stroke: PALETTE.ink, size: 22, h: 40,
    });
  }
  return layout;
}
