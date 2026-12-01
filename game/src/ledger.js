// The tally ledger: START, PORT, PRIZE, CARGO SOLD, CREW WAGES, then the
// rule across and FINAL GOLD. Values come from economy.js, never typed here.
import { PALETTE } from './theme.js';
import { ledgerRows, finalGold } from './economy.js';

export function drawLedger(ctx, x, y, w) {
  ctx.save();
  ctx.fillStyle = PALETTE.ink;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  ctx.font = 'bold 34px Georgia, serif';
  ctx.fillText('LEDGER', x, y);
  let cy = y + 44;
  for (const row of ledgerRows()) {
    ctx.font = 'bold 25px Georgia, serif';
    ctx.fillText(row.label, x, cy);
    ctx.textAlign = 'right';
    ctx.fillText(row.value, x + w, cy);
    ctx.textAlign = 'left';
    cy += 42;
  }
  ctx.strokeStyle = PALETTE.ink;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(x, cy - 12);
  ctx.lineTo(x + w, cy - 12);
  ctx.stroke();
  ctx.font = 'bold 32px Georgia, serif';
  ctx.fillText('FINAL GOLD', x, cy + 26);
  ctx.textAlign = 'right';
  ctx.fillText(finalGold().toLocaleString('en-US'), x + w, cy + 26);
  ctx.restore();
  return { x, y, w, h: cy + 26 - y };
}
