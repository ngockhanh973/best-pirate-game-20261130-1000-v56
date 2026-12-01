// render-port.js — shot 2, in port. The PICK 1 OF 3: three lots on the
// table, the officers below, and the two enemy sloops reduced to pills on
// the harbour water. No code ship anywhere: the port is the painting, the
// game only lays its panels over it.

import { COLORS, FONTS, panel, drawText } from './theme.js';
import { PORT_CHOICES, PICKED_CHOICE } from './decisions.js';
import { drawShipPanel, drawOfficers, drawSloopPill } from './panels.js';
import { SECOND_SLOOP, CRIMSON_SLOOP, secondSloopLines, crimsonSloopLines } from './sloop.js';
import { drawBreadth, drawGoal, drawBottomBar, drawControls } from './hud.js';
import { vignette } from './sea.js';

/** Draw an image to cover the whole canvas (centre-cropped, no stretch). */
function cover(ctx, img, w, h) {
  const s = Math.max(w / img.naturalWidth, h / img.naturalHeight);
  const dw = img.naturalWidth * s;
  const dh = img.naturalHeight * s;
  ctx.drawImage(img, (w - dw) / 2, (h - dh) / 2, dw, dh);
}

/** Word-wrap a line to a max width, returning up to two lines. */
function wrapLine(ctx, text, maxW, font) {
  ctx.save();
  ctx.font = font;
  const words = text.split(' ');
  const lines = [''];
  for (const word of words) {
    const trial = lines[lines.length - 1] ? `${lines[lines.length - 1]} ${word}` : word;
    if (ctx.measureText(trial).width <= maxW || lines[lines.length - 1] === '') {
      lines[lines.length - 1] = trial;
    } else if (lines.length < 2) {
      lines.push(word);
    } else {
      lines[1] += ` ${word}`;
    }
  }
  ctx.restore();
  return lines.slice(0, 2);
}

/** One port card (CACAO / POWDER / CREW). */
function drawCard(ctx, x, y, w, h, choice, picked) {
  panel(ctx, x, y, w, h, {
    radius: 12,
    border: picked ? COLORS.red : COLORS.gold,
    borderWidth: picked ? 3 : 2,
  });
  drawText(ctx, choice.name, x + 16, y + 32, {
    font: `bold 20px ${FONTS.body}`,
    color: COLORS.ink,
  });
  drawText(ctx, `[${choice.key}]`, x + w - 16, y + 30, {
    font: `bold 16px ${FONTS.body}`,
    color: COLORS.red,
    align: 'right',
  });
  drawText(ctx, choice.gain, x + 16, y + 60, {
    font: `16px ${FONTS.body}`,
    color: COLORS.ink,
  });
  drawText(ctx, choice.costLabel, x + 16, y + 84, {
    font: `bold 16px ${FONTS.body}`,
    color: COLORS.red,
  });
  const lines = wrapLine(ctx, choice.line, w - 32, `italic 14px ${FONTS.body}`);
  lines.forEach((line, i) => {
    drawText(ctx, line, x + 16, y + 110 + i * 18, {
      font: `italic 14px ${FONTS.body}`,
      color: COLORS.inkSoft,
    });
  });
  if (picked) {
    drawText(ctx, '✓ PICKED', x + w / 2, y + h - 14, {
      font: `bold 15px ${FONTS.body}`,
      color: COLORS.red,
      align: 'center',
    });
  }
}

/** The gold SAIL ON button. */
function drawSailOn(ctx, cx, y) {
  const text = 'SAIL ON →  [Enter]';
  ctx.save();
  ctx.font = `bold 18px ${FONTS.body}`;
  const w = ctx.measureText(text).width + 36;
  panel(ctx, cx - w / 2, y, w, 44, { radius: 22, fill: COLORS.gold, border: COLORS.goldDeep });
  drawText(ctx, text, cx, y + 29, {
    font: `bold 18px ${FONTS.body}`,
    color: COLORS.ink,
    align: 'center',
  });
  ctx.restore();
}

/** Render shot 2 (PORT) onto ctx with the loaded background image. */
export function renderPort(ctx, state, bg) {
  const W = 1280;
  const H = 800;
  cover(ctx, bg, W, H);
  vignette(ctx, W, H, 0.12);

  drawBreadth(ctx, state);
  drawGoal(ctx, state, 'powder');
  drawShipPanel(ctx, 920, 72, 344, 132, state);

  drawText(ctx, 'COPPERLAW REACH', 32, 200, {
    font: `bold 76px ${FONTS.headline}`,
    color: COLORS.cream,
    shadow: true,
    shadowColor: 'rgba(20, 10, 2, 0.75)',
    shadowBlur: 8,
    shadowOffsetY: 3,
    outline: 'rgba(30, 18, 6, 0.65)',
    outlineWidth: 4,
  });
  drawText(ctx, 'PORT 2/6 · STOCK POWDER BEFORE YOU SAIL', 32, 240, {
    font: `bold 24px ${FONTS.headline}`,
    color: COLORS.goldSoft,
    shadow: true,
    shadowColor: 'rgba(20, 10, 2, 0.7)',
    shadowBlur: 5,
    shadowOffsetY: 2,
    outline: 'rgba(30, 18, 6, 0.55)',
    outlineWidth: 3,
  });

  PORT_CHOICES.forEach((choice, i) => {
    drawCard(ctx, 200 + i * 300, 300, 280, 170, choice, choice === PICKED_CHOICE);
  });

  drawOfficers(ctx, 150, 640, 640, 90);
  drawSailOn(ctx, 900, 668);
  drawSloopPill(ctx, SECOND_SLOOP.atPort[0], SECOND_SLOOP.atPort[1], secondSloopLines());
  drawSloopPill(ctx, CRIMSON_SLOOP.atPort[0], CRIMSON_SLOOP.atPort[1], crimsonSloopLines());

  drawControls(ctx);
  drawBottomBar(ctx, state);
}
