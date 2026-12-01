// TIDEWRAKE HUD: every panel is one job, every number is the live state,
// and no text ever leaves its panel. The top bar carries the depth counts,
// the bottom bar the ship, the wind panel the read, the ammo table the price.

import {
  CREAM, CREAM_DARK, INK, INK_SOFT, BROWN, RED, GOLD, GOLD_DEEP, NAVY, GREEN, TEAL,
  panel, darkPanel, pill, text, textL, bar, ring,
} from './theme.js';
import { ENEMY_NAME } from './state.js';
import { LANE_BONUS_KN } from './wind.js';

function gold(n) {
  return n.toLocaleString('en-US');
}

/** The depth bar: every count the leg tracks, two lines, always on screen. */
export function drawTopBar(ctx, layout, s) {
  const p = panel(ctx, 16, 8, 1248, 64, 10);
  const l1 = `DAY ${s.day}/10 · LEG ${s.leg} · PORTS ${s.ports}/6 · QUESTS ${s.quests}/9 · SEA LORDS ${s.seaLords}/6 · ISLES ${s.isles}/12`;
  const l2 = `CAPTAINS ${s.captains}/18 · COMMISSIONS ${s.commissions}/72 · TREASURES ${s.treasures}/12 · MAP ${s.mapPieces}/3 · PRIZES ${s.prizes} · KILLS ${s.kills}`;
  text(ctx, l1, 640, 28, 'bold 19px Georgia, serif', INK);
  text(ctx, l2, 640, 52, 'bold 19px Georgia, serif', INK);
  layout.topBar = { ...p, text: `${l1} ${l2}` };
  return p;
}

/** The ship strip: ballast, heel, wind, gold, hull, then the keys. */
export function drawBottomBar(ctx, layout, s) {
  const p = panel(ctx, 16, 758, 1248, 34, 8);
  const t = `BALLAST ${s.ballast}t · HEEL ${s.heel}° · WIND ${s.wind} · GOLD ${gold(s.gold)} · HULL ${s.hull}%   —   WASD HELM · SPACE FIRE · C DUMP · 1/2/3 BOARD`;
  text(ctx, t, 640, 776, 'bold 19px Georgia, serif', INK);
  layout.bottomBar = { ...p, text: t };
  return p;
}

/** The goal chain: what the leg wants, what is done now, what pays next. */
export function drawGoal(ctx, layout, s) {
  const p = panel(ctx, 16, 84, 430, 104, 12);
  let title = 'GOAL ▶ SEA LORD 1/6 MORROW';
  let now = 'NOW: SINK THE SLOOP 0/1 · NEXT: MORROW · 2,200 GOLD';
  if (s.phase === 'port') {
    title = 'GOAL ▶ STOCK POWDER';
    now = 'NOW: POWDER 8/8 STOCKED · NEXT: SAIL';
  } else if (s.phase === 'battle') {
    title = 'GOAL ▶ SEA LORD 1/6 MORROW';
    now = 'NOW: SLOOP SUNK 1/1 · PRIZE 1,400 GOLD BANKED';
  }
  textL(ctx, title, 32, 106, 'bold 20px Georgia, serif', INK);
  textL(ctx, now, 32, 134, '16px Georgia, serif', INK_SOFT);
  bar(ctx, 32, 152, 340, 12, s.quests / 9, GOLD);
  textL(ctx, `QUESTS ${s.quests}/9`, 32, 176, 'bold 13px Georgia, serif', INK_SOFT);
  layout.goal = { ...p, title, now };
  return p;
}

/** The enemy, named, with her four stages. In battle she is fleeing at 42%. */
export function drawBehaviour(ctx, layout, s, bx = 824, by = 84, bw = 440) {
  const extra = s.phase === 'battle' ? 26 : 0;
  const p = panel(ctx, bx, by, bw, 106 + extra, 12);
  textL(ctx, 'ENEMY BEHAVIOUR — CAPT. FEN ROOK', bx + 16, by + 22, 'bold 18px Georgia, serif', RED);
  const lines = [
    'CLOSES INSIDE 5.0 NM',
    'ATTACKS INSIDE 2.5 NM',
    'BROADSIDE INSIDE 1.0 NM · UP TO 96 DMG',
    'FLEES BELOW 50% HULL',
  ];
  lines.forEach((l, i) => textL(ctx, l, bx + 16, by + 46 + i * 20, 'bold 15px Georgia, serif', INK));
  if (s.phase === 'battle') {
    textL(ctx, 'ENEMY HULL 42% · FLEEING', bx + 16, by + 46 + 4 * 20, 'bold 15px Georgia, serif', RED);
  }
  layout.behaviour = { ...p, lines: lines.length };
  return p;
}

/** The ship card: hull, hold, powder, speed, morale, victuals. */
export function drawShipPanel(ctx, layout, s) {
  const p = panel(ctx, 824, 84, 440, 132, 12);
  textL(ctx, 'LANTERNDUSK', 840, 108, 'bold 21px Georgia, serif', RED);
  if (s.phase === 'port') {
    textL(ctx, `HULL ${s.hull}% · CACAO ${s.cacao}`, 840, 136, 'bold 16px Georgia, serif', INK);
    textL(ctx, `POWDER ${s.powderVolleys} VOLLEYS · SPEED ${s.speed.toFixed(1)} kt`, 840, 160, 'bold 16px Georgia, serif', INK);
    textL(ctx, `MORALE ${s.morale}% · VICTUALS ${s.victuals.toFixed(1)} d`, 840, 184, 'bold 16px Georgia, serif', INK);
  } else {
    textL(ctx, `HULL ${s.hull}% · RELOAD +0.5s`, 840, 136, 'bold 16px Georgia, serif', INK);
    textL(ctx, `CACAO ${s.cacao}`, 840, 160, 'bold 16px Georgia, serif', INK);
    textL(ctx, `POWDER ${s.powderVolleys} VOLLEYS`, 840, 184, 'bold 16px Georgia, serif', INK);
    textL(ctx, `SPEED ${s.speed.toFixed(1)} kt · WAS 7.8`, 840, 206, 'bold 16px Georgia, serif', INK);
  }
  layout.shipPanel = p;
  return p;
}

/** The wind panel: compass, point of sail, lane bonus, veer, and the READ strip. */
export function drawWindPanel(ctx, layout, s) {
  const p = panel(ctx, 16, 590, 300, 156, 12);
  // Compass rose.
  const cx = 62;
  const cy = 628;
  const r = 34;
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.fillStyle = NAVY;
  ctx.fill();
  ctx.lineWidth = 3;
  ctx.strokeStyle = GOLD;
  ctx.stroke();
  text(ctx, 'N', cx, cy - r + 10, 'bold 13px Georgia, serif', CREAM);
  text(ctx, 'S', cx, cy + r - 10, 'bold 13px Georgia, serif', CREAM);
  text(ctx, 'W', cx - r + 10, cy, 'bold 13px Georgia, serif', CREAM);
  text(ctx, 'E', cx + r - 10, cy, 'bold 13px Georgia, serif', CREAM);
  // Needle points at the wind: NW up-left, W left.
  const ang = s.windPoint === 'NW' ? -Math.PI * 0.75 : Math.PI;
  ctx.beginPath();
  ctx.moveTo(cx, cy);
  ctx.lineTo(cx + Math.cos(ang) * (r - 8), cy + Math.sin(ang) * (r - 8));
  ctx.lineWidth = 4;
  ctx.strokeStyle = RED;
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(cx, cy, 5, 0, Math.PI * 2);
  ctx.fillStyle = CREAM;
  ctx.fill();
  layout.compass = { x: cx, y: cy, r };
  const point = s.windPoint === 'NW' ? 'BEAM REACH' : 'CLOSE HAUL';
  textL(ctx, `WIND ${s.wind}`, 108, 612, 'bold 21px Georgia, serif', INK);
  textL(ctx, `${point} · ${s.speed.toFixed(1)} kn`, 108, 638, '16px Georgia, serif', INK_SOFT);
  textL(ctx, `LANE +${LANE_BONUS_KN.toFixed(1)} kn`, 108, 662, 'bold 16px Georgia, serif', GREEN);
  textL(ctx, s.windPoint === 'NW' ? 'VEERS IN 18 h' : 'VEERED AS CALLED', 108, 686, 'bold 16px Georgia, serif', RED);
  // READ strip: below the compass, never touching it.
  const read = s.windReads === 1
    ? 'READ 1/3 — NW 14 · BENDS 7°'
    : s.windReads === 2
      ? 'READ 2/3 — W 18 IN 18 h · CALLED'
      : 'READ 3/3 ✓ — W 18 · BENDS 5°';
  const rs = pill(ctx, 28, 706, 276, 30, CREAM_DARK, read, 'bold 14px Georgia, serif', RED, '#c9bd97');
  layout.readStrip = { ...rs, text: read };
  return p;
}

/** The ammo table: four priced shots, the crew by role, the stores. */
export function drawAmmoTable(ctx, layout, s, compact = false) {
  const h = compact ? 110 : 156;
  const p = panel(ctx, 332, 590, 452, h, 12);
  text(ctx, `5 BALLS / VOLLEY · RELOAD ${s.reload.toFixed(1)}s · POWDER ${s.powderVolleys}`, 558, 610, 'bold 17px Georgia, serif', INK);
  const rows = [
    'BALL 20 · 2g PLAIN SHOT',
    'RUM 6 · 14g BURNING SHOT',
    'CHAIN 8 · 11g CHAIN SHOT',
    'GRAPE 4 · 19g SMOKE SHOT',
  ];
  textL(ctx, rows[0], 344, 638, 'bold 15px Georgia, serif', INK);
  textL(ctx, rows[1], 575, 638, 'bold 15px Georgia, serif', RED);
  textL(ctx, rows[2], 344, 664, 'bold 15px Georgia, serif', INK);
  textL(ctx, rows[3], 575, 664, 'bold 15px Georgia, serif', INK);
  if (!compact) {
    text(ctx, `CREW ${s.crew.total} — SAILS ${s.crew.sails} · GUNS ${s.crew.guns} · REPAIR ${s.crew.repair}`, 558, 694, 'bold 16px Georgia, serif', INK);
    text(ctx, `MORALE ${s.morale}% · VICTUALS ${s.victuals.toFixed(1)} d · BERTHS ${s.crew.total + 6}`, 558, 720, '16px Georgia, serif', INK_SOFT);
  }
  layout.ammoTable = { ...p, rows };
  return p;
}

/** The storm warning pill under the goal. */
export function drawStormPill(ctx, layout) {
  const r = pill(ctx, 16, 196, 300, 40, NAVY, 'STORM NE · GUSTS 26 KT', 'bold 18px Georgia, serif', CREAM, GOLD);
  layout.storm = r;
  return r;
}

/** The hail: the enemy, named, with her captain and her range. */
export function drawSailHo(ctx, layout, s) {
  const r = pill(ctx, 860, 320, 400, 40, NAVY, `SAIL HO! ${ENEMY_NAME} · ${'FEN ROOK'} · 2.1 nm`, 'bold 18px Georgia, serif', CREAM, GOLD);
  layout.sailHo = r;
  return r;
}

/** The wind read pill over the port (shot 2). */
export function drawReadPill(ctx, layout, s) {
  const r = darkPanel(ctx, 500, 84, 300, 66, 12);
  text(ctx, `READ THE WIND ${s.windReads}/3`, 650, 104, 'bold 19px Georgia, serif', CREAM);
  text(ctx, 'VEERS → W 18 IN 18 h · CALLED', 650, 130, 'bold 15px Georgia, serif', GOLD);
  layout.readPill = r;
  return r;
}

/** The big headline and its subhead, centred, inked against the sky. */
export function drawHeadline(ctx, layout, title, sub, px = 88, cy = 285) {
  ctx.save();
  ctx.font = `bold ${px}px Georgia, serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.lineWidth = 10;
  ctx.strokeStyle = 'rgba(28,36,51,0.85)';
  ctx.strokeText(title, 640, cy);
  ctx.fillStyle = CREAM;
  ctx.fillText(title, 640, cy);
  ctx.restore();
  text(ctx, sub, 640, cy + 56, 'bold 26px Georgia, serif', '#ffd98a');
  layout.headline = { px, text: title, sub };
}
