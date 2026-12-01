// compass.js — the compass rose and the wind block beside it. The rose
// shows the wind's quarter; the block quotes the wind the way a captain
// reads it: direction and strength, point of sail and speed, and when the
// wind is due to veer. All three lines are real numbers from the voyage.

import { COLORS, FONTS, drawText, panel } from './theme.js';
import { beamReachLabel, veerLabel, windLabel } from './wind.js';

/** The compass rose: dark face, gold ring, N/E/S/W and a wind needle. */
export function drawRose(ctx, cx, cy, r, windDir) {
  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.fillStyle = COLORS.tealDark;
  ctx.fill();
  ctx.lineWidth = 3;
  ctx.strokeStyle = COLORS.gold;
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(cx, cy, r - 8, 0, Math.PI * 2);
  ctx.lineWidth = 1;
  ctx.strokeStyle = 'rgba(201, 162, 39, 0.6)';
  ctx.stroke();
  // Cardinal ticks.
  const dirs = { N: -Math.PI / 2, E: 0, S: Math.PI / 2, W: Math.PI };
  ctx.fillStyle = COLORS.cream;
  ctx.font = `bold ${Math.round(r * 0.32)}px ${FONTS.body}`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  for (const [letter, ang] of Object.entries(dirs)) {
    ctx.fillText(letter, cx + Math.cos(ang) * (r - 16), cy + Math.sin(ang) * (r - 16));
  }
  // Wind needle: a gold arrow pointing from the wind's quarter.
  const windAng = { N: -Math.PI / 2, NE: -Math.PI / 4, E: 0, SE: Math.PI / 4, S: Math.PI / 2, SW: (3 * Math.PI) / 4, W: Math.PI, NW: (-3 * Math.PI) / 4 }[windDir] ?? 0;
  ctx.translate(cx, cy);
  ctx.rotate(windAng + Math.PI);
  ctx.beginPath();
  ctx.moveTo(0, -r + 14);
  ctx.lineTo(7, 6);
  ctx.lineTo(-7, 6);
  ctx.closePath();
  ctx.fillStyle = COLORS.goldSoft;
  ctx.fill();
  ctx.beginPath();
  ctx.arc(0, 0, 5, 0, Math.PI * 2);
  ctx.fillStyle = COLORS.redBright;
  ctx.fill();
  ctx.restore();
}

/**
 * Compass + wind block. The rose sits at (cx, cy); the three wind lines run
 * to its right: WIND NW 14 / BEAM REACH · 9.2 kn / VEERS IN 18 h.
 */
export function drawCompass(ctx, cx, cy, r, state) {
  drawRose(ctx, cx, cy, r, state.wind);
  // The wind block sits on its own parchment panel: dark ink on the painted
  // sea is unreadable, so the three wind lines get a parchment back.
  ctx.save();
  panel(ctx, cx + r + 6, cy - r - 6, 268, 84, { radius: 10 });
  ctx.restore();
  const tx = cx + r + 14;
  drawText(ctx, windLabel(state.wind, state.windSpeed), tx, cy - r + 6, {
    font: `bold 20px ${FONTS.body}`,
    color: COLORS.ink,
  });
  drawText(ctx, beamReachLabel(state.speed), tx, cy - r + 34, {
    font: `bold 16px ${FONTS.body}`,
    color: COLORS.inkSoft,
  });
  drawText(ctx, veerLabel(), tx, cy - r + 58, {
    font: `16px ${FONTS.body}`,
    color: COLORS.inkSoft,
  });
}
