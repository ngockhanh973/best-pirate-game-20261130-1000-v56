// hud.js — the shared HUD: the two-row breadth bar, the goal chain, the
// guns line with ammo and crew, the bottom bar, the control hints and the
// storm banner. Every number here is a canonical number from state.js.

import { COLORS, FONTS, panel, drawText, progressBar } from './theme.js';
import { CANON } from './state.js';
import { ammoLine, crewLine } from './panels.js';

/** The two-row breadth bar (top of every shot). */
export function drawBreadth(ctx, state) {
  panel(ctx, 16, 8, 1248, 56, { radius: 12 });
  const row1 = `LEG ${state.legNo ?? state.leg} · PORTS ${state.ports}/${state.portsTotal} · QUESTS ${state.quests}/${state.questsTotal} · SEA LORDS ${state.seaLords}/${state.seaLordsTotal}`;
  const row2 = `ISLES ${state.isles}/${state.islesTotal} · CAPTAINS ${state.captains}/${state.captainsTotal} · PRIZES ${state.prizes} · KILLS ${state.kills}`;
  drawText(ctx, row1, 640, 30, {
    font: `bold 17px ${FONTS.body}`,
    color: COLORS.ink,
    align: 'center',
  });
  drawText(ctx, row2, 640, 54, {
    font: `bold 17px ${FONTS.body}`,
    color: COLORS.ink,
    align: 'center',
  });
}

/** Goal-chain lines for a shot: title, bar fraction, NOW and NEXT. */
function goalSpec(state, kind) {
  if (kind === 'powder') {
    return {
      title: 'GOAL ▸ STOCK POWDER',
      frac: state.powder / 8,
      now: 'POWDER 8/8 STOCKED',
      next: 'SAIL · FULL GUNS',
    };
  }
  if (state.shot === 3) {
    return {
      title: `GOAL ▸ SEA LORD ${state.seaLords}/${state.seaLordsTotal} MORROW`,
      frac: state.seaLords / state.seaLordsTotal,
      now: 'SINK THE SLOOP 1/1',
      next: 'PRIZE 1,400 GOLD',
    };
  }
  return {
    title: `GOAL ▸ SEA LORD ${state.seaLords}/${state.seaLordsTotal} MORROW`,
    frac: state.seaLords / state.seaLordsTotal,
    now: 'SINK THE SLOOP 0/1',
    next: `MORROW · ${CANON.seaLord.bountyGold.toLocaleString('en-US')} GOLD`,
  };
}

/** The goal chain panel: title + progress bar + NOW + NEXT. */
export function drawGoal(ctx, state, kind) {
  const spec = goalSpec(state, kind);
  const x = 16;
  const y = 72;
  const w = 640;
  const h = 66;
  panel(ctx, x, y, w, h, { radius: 10, fill: COLORS.parchmentDeep });
  drawText(ctx, spec.title, x + 14, y + 24, {
    font: `bold 16px ${FONTS.body}`,
    color: COLORS.ink,
  });
  progressBar(ctx, x + w - 150, y + 13, 120, 12, spec.frac);
  drawText(ctx, `NOW: ${spec.now} · NEXT: ${spec.next}`, x + 14, y + 50, {
    font: `bold 14px ${FONTS.body}`,
    color: COLORS.inkSoft,
  });
}

/** The guns line: one tall pill, guns on top, ammo + crew below. `y` is the
 *  pill's top (682 under sail; 620 in battle, where the board buttons sit
 *  below it). */
export function drawGuns(ctx, state, y = 682) {
  const cx = 640;
  const w = 580;
  const h = 58;
  panel(ctx, cx - w / 2, y, w, h, { radius: h / 2 });
  drawText(ctx, `${state.ballsPerVolley} BALLS / VOLLEY · RELOAD ${state.reload.toFixed(1)}s · POWDER FOR ${state.powder} VOLLEYS`, cx, y + 22, {
    font: `bold 16px ${FONTS.body}`,
    color: COLORS.ink,
    align: 'center',
  });
  drawText(ctx, `${ammoLine()} · ${crewLine()}`, cx, y + 46, {
    font: `14px ${FONTS.body}`,
    color: COLORS.inkSoft,
    align: 'center',
  });
}

/** The bottom bar: ballast, heel, wind, gold and hull. */
export function drawBottomBar(ctx, state) {
  panel(ctx, 16, 766, 1248, 28, { radius: 10 });
  const text = `BALLAST ${state.ballast}t · HEEL ${state.heel}° · WIND ${state.wind} ${state.windSpeed} · GOLD ${state.gold.toLocaleString('en-US')} · HULL ${state.hull}%`;
  drawText(ctx, text, 640, 785, {
    font: `bold 15px ${FONTS.body}`,
    color: COLORS.ink,
    align: 'center',
  });
}

/** The control hints, centred just above the bottom bar. */
export function drawControls(ctx) {
  drawText(ctx, 'WASD HELM · SPACE FIRE · C DUMP · 1/2/3 BOARD', 640, 758, {
    font: `bold 13px ${FONTS.body}`,
    color: COLORS.cream,
    align: 'center',
    shadow: true,
    shadowColor: 'rgba(0,0,0,0.6)',
    shadowBlur: 3,
  });
}

/** The storm banner: a red pill at the bottom-left. */
export function drawStorm(ctx, state) {
  const text = `STORM ${state.storm.dir} · GUSTS ${state.storm.gusts} KT`;
  ctx.save();
  ctx.font = `bold 15px ${FONTS.body}`;
  const w = ctx.measureText(text).width + 28;
  panel(ctx, 16, 720, w, 28, {
    radius: 14,
    fill: COLORS.red,
    border: COLORS.redBright,
    shadow: false,
  });
  drawText(ctx, text, 16 + w / 2, 739, {
    font: `bold 15px ${FONTS.body}`,
    color: COLORS.cream,
    align: 'center',
  });
  ctx.restore();
}
