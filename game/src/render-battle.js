// Shot 3 — DUMP CARGO. The climax, per target 3: the PAINTED ship
// (bg-battle) IS the hero — the code ship is hidden, never drawn on
// top of the painted one (that was the doubling bug). The broadside
// firing (arc + volley + flash from the painted muzzle), the painted
// crates tumbling off the deck (no code crates — that would double
// them), the ship panel in open sea middle-bottom, "−69" / "−29 ×2"
// in open sea at x~880, and the BOARD HER? bar with three real
// choices at the bottom. The painted red-sailed ship at the far right
// IS the crimson sloop (Morrow) — no code crimson or 2nd sloop is
// drawn here: the painted enemy + the ship panel + the damage numbers
// + the boarding bar leave no clean spot for code sloops without
// overlap (the 2nd sloop is shown in shot 1, on the waterline).
import { SHIP_NAME, CANON } from './state.js';
import { PALETTE, headline, label, pill, rr } from './theme.js';
import { drawSea } from './sea.js';
import { drawRain, drawLightning } from './storm.js';
import { drawArc } from './arc.js';
import { breadthBar, enemyBehaviourPanel } from './panels.js';
import { drawBurst, drawVolley } from './feel.js';

// Painted muzzle (measured from bg-battle.png, brightest flash pixel):
// img (394,456) -> canvas (367,507). The arc + volley start here.
// Painted hero bbox (canvas): sails + hull, img x 60-420 y 50-580.
const PAINTED_MUZZLE = [367, 507];
const PAINTED_SHIP = { x: -4, y: 55, w: 400, h: 589, bow: PAINTED_MUZZLE };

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
  layout.breadthBar = breadthBar(ctx, state);
  const { x: ox, y: oy } = game.offset;
  ctx.save();
  ctx.translate(ox, oy);
  // No code hero ship: the painted ship IS the hero. No code sloops:
  // the painted red-sailed ship IS the crimson sloop, and the painted
  // crates are the dumped cargo (no code crates — that would double).
  layout.ship = PAINTED_SHIP;
  layout.sloop = null;
  layout.sloop2 = null;
  layout.crates = null;
  // Arc from the painted muzzle to the rings. The volley tracks it.
  layout.arc = drawArc(ctx, PAINTED_MUZZLE, [690, 330], state.heel);
  drawVolley(ctx, game.feel);
  for (const b of game.feel.bursts) drawBurst(ctx, b);
  ctx.restore();
  layout.headline = headline(ctx, 'DUMP CARGO', 700, 122, 74, PALETTE.cream);
  // Goal chain (between the headline and STRUCK): the current goal.
  label(ctx, 'GOAL ▸ SEA LORD 1/6 MORROW — SINK THE SLOOP', 700, 145, 16, PALETTE.gold, 'center');
  layout.struck = pill(ctx, 700, 170, 'STRUCK — FLEEING · PRIZE +1,400g', {
    fill: '#14202C', color: PALETTE.gold, stroke: PALETTE.gold, size: 20, h: 38,
  });
  layout.dump = pill(ctx, 700, 220, 'DUMP → HEEL 20° to 9° · SPEED 7.8 to 8.4 kn', {
    fill: '#14202C', color: PALETTE.cream, stroke: PALETTE.gold, size: 20, h: 38,
  });
  // Enemy behaviour panel (open sky right, near the painted enemy):
  // the crimson sloop's true FSM rules from ai.js.
  layout.behaviour = enemyBehaviourPanel(ctx, 855, 280);
  // Guns status line (bottom-left, below the painted crates, above
  // the boarding bar): 5 balls per volley (feel.js), reload + powder
  // from live state (1 powder = 1 volley).
  label(ctx, `5 BALLS / VOLLEY · RELOAD ${state.reload.toFixed(1)}s · POWDER FOR ${state.powder} VOLLEYS`, 12, 718, 16, PALETTE.gold, 'left');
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
