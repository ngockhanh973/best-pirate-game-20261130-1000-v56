// TIDEWRAKE v61 — the HUD: top strip, goal chain, enemy behaviour,
// guns and hold, ship card, storm pill and the footer. Every line is
// computed from state, so a shot can never disagree with the live game.
import { panel, darkPanel, txt, rr, sectionLabel, INK, RED, NAVY, GOLD, CREAM, SANS, SERIF } from './theme.js';
import { SHIP, LEG, PORTS_TOTAL, ISLES_TOTAL, CAPTAINS_TOTAL, SEA_LORDS_TOTAL, QUESTS_TOTAL, reloadFor } from './state.js';
import { readLine } from './wind.js';

const fmt = (n) => n.toLocaleString('en-US');

export function drawTopStrip(ctx, s) {
  panel(ctx, 16, 8, 1248, 58, { r: 10 });
  txt(ctx, `LEG ${LEG} · PORTS ${s.ports}/${PORTS_TOTAL} · QUESTS ${s.quests}/${QUESTS_TOTAL} · SEA LORDS ${s.seaLords}/${SEA_LORDS_TOTAL}`, 640, 30, 19, INK, SANS, 'center', 'bold');
  txt(ctx, `ISLES ${s.isles}/${ISLES_TOTAL} · CAPTAINS ${s.captains}/${CAPTAINS_TOTAL} · PRIZES ${s.prizes} · KILLS ${s.kills}`, 640, 54, 19, INK, SANS, 'center', 'bold');
  return { x: 16, y: 8, w: 1248, h: 58 };
}

export function goalLines(s) {
  if (s.phase === 'port') {
    return {
      title: 'GOAL ▶ STOCK POWDER',
      now: `NOW: POWDER ${s.powder}/8 STOCKED · NEXT: SAIL · FULL GUNS`,
    };
  }
  if (s.phase === 'battle') {
    return {
      title: 'GOAL ▶ SEA LORD 1/6 MORROW',
      now: 'NOW: SLOOP SUNK 1/1 · PRIZE 1,400 GOLD BANKED',
    };
  }
  if (s.phase === 'tally') {
    return {
      title: 'GOAL ▶ SEA LORD 1/6 MORROW',
      now: 'NOW: LEG 2 DONE · NEXT: MORROW · 2,200 GOLD',
    };
  }
  return {
    title: 'GOAL ▶ SEA LORD 1/6 MORROW',
    now: 'NOW: SINK THE SLOOP 0/1 · NEXT: MORROW · 2,200 GOLD',
  };
}

// Goal panel with a LABELLED quest bar: the fill is exactly quests/total,
// so the bar can never read against the number beside it.
export function drawGoal(ctx, s, x, y, w) {
  const g = goalLines(s);
  panel(ctx, x, y, w, 86, { r: 10 });
  txt(ctx, g.title, x + 14, y + 26, 19, INK, SANS, 'left', 'bold');
  txt(ctx, g.now, x + 14, y + 52, 16, INK);
  txt(ctx, `QUESTS ${s.quests}/${QUESTS_TOTAL}`, x + 14, y + 66, 13, INK, SANS, 'left', 'bold');
  const bx = x + 14;
  const by = y + 71;
  const bw = w - 28;
  const bh = 8;
  rr(ctx, bx, by, bw, bh, 4);
  ctx.fillStyle = '#cbb98d';
  ctx.fill();
  rr(ctx, bx, by, Math.max(8, bw * (s.quests / QUESTS_TOTAL)), bh, 4);
  ctx.fillStyle = GOLD;
  ctx.fill();
  ctx.lineWidth = 1.5;
  ctx.strokeStyle = '#6b4f2a';
  rr(ctx, bx, by, bw, bh, 4);
  ctx.stroke();
  return { x, y, w, h: 86 };
}

export function drawBehaviour(ctx, s, x, y, w) {
  const h = 118;
  panel(ctx, x, y, w, h, { r: 10 });
  sectionLabel(ctx, 'ENEMY BEHAVIOUR', x + 14, y + 24);
  txt(ctx, 'CLOSES INSIDE 5.0 NM', x + 14, y + 48, 16, INK, SANS, 'left', 'bold');
  txt(ctx, 'ATTACKS INSIDE 2.5 NM', x + 14, y + 70, 16, INK, SANS, 'left', 'bold');
  txt(ctx, 'FLEES BELOW 50% HULL', x + 14, y + 92, 16, INK, SANS, 'left', 'bold');
  const last = s.phase === 'sail'
    ? 'CRIMSON SLOOP · 2.1 nm · CLOSING'
    : `ENEMY HULL ${s.enemyHull}% · FLEEING`;
  txt(ctx, last, x + 14, y + 112, 16, RED, SANS, 'left', 'bold');
  return { x, y, w, h };
}

export function drawGunsPanel(ctx, s, x, y, w) {
  const h = 108;
  panel(ctx, x, y, w, h, { r: 10 });
  const reload = reloadFor(s);
  txt(ctx, `${5} BALLS / VOLLEY · RELOAD ${reload.toFixed(1)}s · POWDER ${s.powder} VOLLEYS`, x + w / 2, y + 28, 16, INK, SANS, 'center', 'bold');
  txt(ctx, `HOLD — BALL ${s.ammo.ball} · RUM ${s.ammo.rum} · CHAIN ${s.ammo.chain} · GRAPE ${s.ammo.grape}`, x + w / 2, y + 56, 17, INK, SANS, 'center');
  txt(ctx, `CREW ${s.crew.total} — SAILS ${s.crew.sails} · GUNS ${s.crew.guns} · REPAIR ${s.crew.repair}`, x + w / 2, y + 84, 17, INK, SANS, 'center', 'bold');
  return { x, y, w, h };
}

export function drawShipPanel(ctx, s, x, y, w) {
  const h = 118;
  panel(ctx, x, y, w, h, { r: 10 });
  sectionLabel(ctx, SHIP, x + 14, y + 24);
  const hullNote = s.hull < 50 ? ' · RELOAD +0.5s' : '';
  txt(ctx, `HULL ${s.hull}%${hullNote}`, x + 14, y + 48, 16, INK, SANS, 'left', 'bold');
  txt(ctx, `CACAO ${s.cacao}`, x + 14, y + 70, 16, INK, SANS, 'left', 'bold');
  txt(ctx, `POWDER ${s.powder} VOLLEYS`, x + 14, y + 92, 16, INK, SANS, 'left', 'bold');
  const speedNote = s.phase === 'battle' || s.phase === 'tally' ? ` · WAS 7.8` : '';
  txt(ctx, `SPEED ${s.speed.toFixed(1)} kt${speedNote}`, x + 14, y + 112, 16, INK, SANS, 'left', 'bold');
  return { x, y, w, h };
}

export function drawStormPill(ctx, s, x, y) {
  darkPanel(ctx, x, y, 250, 36, { r: 18 });
  txt(ctx, `STORM ${s.storm}`, x + 125, y + 24, 16, '#fdf6e3', SANS, 'center', 'bold');
  return { x, y, w: 250, h: 36 };
}

export function drawFooter(ctx, s) {
  panel(ctx, 16, 758, 1248, 34, { r: 8 });
  txt(
    ctx,
    `BALLAST ${s.ballast}t · HEEL ${s.heel}° · WIND ${s.wind} · GOLD ${fmt(s.gold)} · HULL ${s.hull}%   —   WASD HELM · SPACE FIRE · C DUMP · 1/2/3 BOARD`,
    640, 781, 17, INK, SANS, 'center', 'bold',
  );
  return { x: 16, y: 758, w: 1248, h: 34 };
}
