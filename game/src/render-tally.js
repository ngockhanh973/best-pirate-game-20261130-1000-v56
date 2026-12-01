// render-tally.js — shot 4, the tally. The leg closes with three panels
// on one screen: the ledger that adds up, the chart of the six ports, and
// the gold graph that dips at the port and climbs to 2,860. Grade A, best
// leg, and the road to leg 3.

import { COLORS, FONTS, panel, drawText, headline, subhead } from './theme.js';
import { LEDGER_ROWS, LEDGER_FINAL, signed } from './ledger.js';
import { drawTallyChart } from './chart.js';
import { drawGoldGraph } from './tally-graph.js';
import { drawBreadth, drawBottomBar } from './hud.js';
import { vignette } from './sea.js';

/** Draw an image to cover the whole canvas (centre-cropped, no stretch). */
function cover(ctx, img, w, h) {
  const s = Math.max(w / img.naturalWidth, h / img.naturalHeight);
  const dw = img.naturalWidth * s;
  const dh = img.naturalHeight * s;
  ctx.drawImage(img, (w - dw) / 2, (h - dh) / 2, dw, dh);
}

/** The ledger panel: five rows and a final that sums them. */
function drawLedger(ctx, x, y, w, h) {
  panel(ctx, x, y, w, h, { radius: 12, innerLine: true });
  drawText(ctx, 'LEDGER — LEG 2', x + 16, y + 26, {
    font: `bold 15px ${FONTS.body}`,
    color: COLORS.red,
  });
  ctx.save();
  ctx.strokeStyle = COLORS.gold;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(x + 16, y + 36);
  ctx.lineTo(x + w - 16, y + 36);
  ctx.stroke();
  ctx.restore();
  LEDGER_ROWS.forEach((row, i) => {
    const ry = y + 62 + i * 28;
    drawText(ctx, row.label, x + 16, ry, {
      font: `bold 15px ${FONTS.body}`,
      color: COLORS.ink,
    });
    drawText(ctx, signed(row.amount), x + w - 16, ry, {
      font: `bold 15px ${FONTS.body}`,
      color: row.amount >= 0 ? COLORS.green : COLORS.red,
      align: 'right',
    });
  });
  ctx.save();
  ctx.strokeStyle = COLORS.red;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(x + 16, y + 202);
  ctx.lineTo(x + w - 16, y + 202);
  ctx.stroke();
  ctx.restore();
  drawText(ctx, 'FINAL', x + 16, y + 228, {
    font: `bold 18px ${FONTS.body}`,
    color: COLORS.red,
  });
  drawText(ctx, LEDGER_FINAL.toLocaleString('en-US'), x + w - 16, y + 228, {
    font: `bold 20px ${FONTS.body}`,
    color: COLORS.red,
    align: 'right',
  });
}

/** The gold grade circle (top-right). */
function drawGrade(ctx, cx, cy, r, grade) {
  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.fillStyle = COLORS.gold;
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = COLORS.red;
  ctx.stroke();
  drawText(ctx, grade, cx, cy + r * 0.36, {
    font: `bold ${Math.round(r * 1.1)}px ${FONTS.headline}`,
    color: COLORS.red,
    align: 'center',
  });
  ctx.restore();
}

/** The gold BEST LEG button. */
function drawBestLeg(ctx, cx, y) {
  const text = 'BEST LEG 2,860 · SAIL LEG 3 →  [Enter]';
  ctx.save();
  ctx.font = `bold 17px ${FONTS.body}`;
  const w = ctx.measureText(text).width + 40;
  panel(ctx, cx - w / 2, y, w, 44, { radius: 22, fill: COLORS.gold, border: COLORS.goldDeep });
  drawText(ctx, text, cx, y + 29, {
    font: `bold 17px ${FONTS.body}`,
    color: COLORS.ink,
    align: 'center',
  });
  ctx.restore();
}

/** Render shot 4 (TALLY) onto ctx with the loaded background image. */
export function renderTally(ctx, state, bg) {
  const W = 1280;
  const H = 800;
  cover(ctx, bg, W, H);
  vignette(ctx, W, H, 0.12);

  drawBreadth(ctx, state);

  headline(ctx, 'LEG 2 TALLIED', 32, 170, 88);
  subhead(ctx, 'GOLD 2,860 · GRADE A · 1 PRIZE · 1 SLOOP SUNK', 32, 210, 24);
  drawGrade(ctx, 1180, 150, 45, 'A');

  drawLedger(ctx, 32, 280, 380, 240);
  drawTallyChart(ctx, 440, 280, 380, 240);
  panel(ctx, 848, 280, 400, 240, { radius: 12 });
  drawGoldGraph(ctx, 848, 280, 400, 240);

  drawBestLeg(ctx, 640, 640);
  drawBottomBar(ctx, state);
}
