// panels.js — the parchment panels that carry the game's systems: the
// enemy's behaviour, the ship's state, the officers, the sloop pills, the
// before/after proof of the cargo dump and the damage numbers. Every panel
// is parchment with a gold border; nothing here is a flat vector ship.

import { COLORS, FONTS, panel, drawText, roundRectPath } from './theme.js';
import { drawPortrait } from './portrait.js';

/** The enemy-behaviour panel: what the crimson sloop does, in three rules. */
export function drawBehaviour(ctx, x, y, w, h) {
  panel(ctx, x, y, w, h, { radius: 10 });
  drawText(ctx, 'ENEMY BEHAVIOUR', x + 14, y + 24, {
    font: `bold 15px ${FONTS.body}`,
    color: COLORS.red,
  });
  const lines = ['CLOSES INSIDE 5.0 NM', 'ATTACKS INSIDE 2.5 NM', 'FLEES BELOW 50% HULL'];
  lines.forEach((line, i) => {
    drawText(ctx, line, x + 14, y + 48 + i * 22, {
      font: `bold 15px ${FONTS.body}`,
      color: COLORS.ink,
    });
  });
}

/** The ship panel: LANTERNDUSK's hull, cargo, powder and speed. */
export function drawShipPanel(ctx, x, y, w, h, state) {
  panel(ctx, x, y, w, h, { radius: 10 });
  drawText(ctx, 'LANTERNDUSK', x + 14, y + 24, {
    font: `bold 15px ${FONTS.body}`,
    color: COLORS.red,
  });
  const lines = [
    `HULL ${state.hull}%`,
    `CACAO ${state.cacao}`,
    `POWDER ${state.powder} VOLLEYS`,
    `SPEED ${state.speed.toFixed(1)} kt`,
  ];
  lines.forEach((line, i) => {
    drawText(ctx, line, x + 14, y + 48 + i * 22, {
      font: `bold 15px ${FONTS.body}`,
      color: COLORS.ink,
    });
  });
}

/** The officers strip: three officers with portraits, names and bonuses. */
export function drawOfficers(ctx, x, y, w, h) {
  panel(ctx, x, y, w, h, { radius: 12 });
  drawText(ctx, 'OFFICERS', x + 14, y + 22, {
    font: `bold 14px ${FONTS.body}`,
    color: COLORS.red,
  });
  const officers = [
    { kind: 'captain', name: 'ILSA KARROW', note: 'Captain' },
    { kind: 'sail', name: 'MAREN VOSS', note: 'Sail +12%' },
    { kind: 'guns', name: 'TAREK ORLOV', note: 'Guns +14%' },
  ];
  const colW = (w - 28) / 3;
  officers.forEach((o, i) => {
    const ox = x + 14 + i * colW;
    const cy = y + h / 2 + 8;
    drawPortrait(ctx, ox + 24, cy, 22, o.kind);
    drawText(ctx, o.name, ox + 54, cy - 4, {
      font: `bold 15px ${FONTS.body}`,
      color: COLORS.ink,
    });
    drawText(ctx, o.note, ox + 54, cy + 16, {
      font: `14px ${FONTS.body}`,
      color: COLORS.inkSoft,
    });
  });
}

/** A two-line sloop pill (name + range/status), centred at (cx, y). */
export function drawSloopPill(ctx, cx, y, lines, opts = {}) {
  const w = opts.w ?? 190;
  const h = opts.h ?? 54;
  const x = cx - w / 2;
  panel(ctx, x, y, w, h, { radius: 10 });
  drawText(ctx, lines[0], cx, y + 22, {
    font: `bold 16px ${FONTS.body}`,
    color: COLORS.ink,
    align: 'center',
  });
  drawText(ctx, lines[1], cx, y + 42, {
    font: `14px ${FONTS.body}`,
    color: COLORS.inkSoft,
    align: 'center',
  });
}

/** The BEFORE / AFTER proof of the cargo dump (shot 3, one screen). */
export function drawBeforeAfter(ctx, cx, y) {
  // BEFORE: red pill, cream text.
  ctx.save();
  ctx.font = `bold 17px ${FONTS.body}`;
  const bw = ctx.measureText('BEFORE — HEEL 20° · WIDE').width + 28;
  roundRectPath(ctx, cx - bw / 2, y, bw, 34, 17);
  ctx.fillStyle = COLORS.red;
  ctx.fill();
  ctx.fillStyle = COLORS.cream;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('BEFORE — HEEL 20° · WIDE', cx, y + 18);
  // AFTER: gold pill, ink text.
  ctx.font = `bold 17px ${FONTS.body}`;
  const aw = ctx.measureText('AFTER DUMP — HEEL 9° · ON TARGET').width + 28;
  roundRectPath(ctx, cx - aw / 2, y + 42, aw, 34, 17);
  ctx.fillStyle = COLORS.gold;
  ctx.fill();
  ctx.fillStyle = COLORS.ink;
  ctx.fillText('AFTER DUMP — HEEL 9° · ON TARGET', cx, y + 60);
  ctx.restore();
}

/** Damage numbers anchored on the enemy hull (shot 3). */
export function drawDamage(ctx) {
  drawText(ctx, '−69', 1010, 500, {
    font: 'bold 44px Georgia, serif',
    color: '#e33d2e',
    align: 'center',
    baseline: 'middle',
    outline: 'rgba(20, 8, 4, 0.8)',
    outlineWidth: 5,
  });
  drawText(ctx, '−29 ×2', 930, 465, {
    font: 'bold 30px Georgia, serif',
    color: '#e33d2e',
    align: 'center',
    baseline: 'middle',
    outline: 'rgba(20, 8, 4, 0.8)',
    outlineWidth: 4,
  });
}

/** The crew-by-role line (sums to the 24 hands aboard). */
export function crewLine() {
  return 'CREW 24 · SAILS 8 · GUNS 10 · REPAIR 6';
}

/** The ammo line (hold counts, HUD-only). */
export function ammoLine() {
  return 'ROUND 20 · RUM 6 · CHAIN 8';
}
