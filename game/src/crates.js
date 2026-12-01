// The dumped cargo: six crates in a row on the water, every crate stamped
// CACAO. The dump is legible because the label is on the crate, not beside it.
import { PALETTE } from './theme.js';

export function drawCrates(ctx, x, y, count, size = 46) {
  ctx.save();
  for (let i = 0; i < count; i++) {
    const cx = x + i * (size + 6);
    const cy = y + (i % 2) * 5;
    ctx.fillStyle = '#8A6D3B';
    ctx.fillRect(cx, cy, size, size);
    ctx.strokeStyle = '#5A3A1A';
    ctx.lineWidth = 3;
    ctx.strokeRect(cx, cy, size, size);
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(cx + size, cy + size);
    ctx.moveTo(cx + size, cy);
    ctx.lineTo(cx, cy + size);
    ctx.stroke();
    ctx.font = 'bold 12px Georgia, serif';
    ctx.fillStyle = PALETTE.cream;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('CACAO', cx + size / 2, cy + size / 2);
  }
  ctx.restore();
  return { x, y, w: count * (size + 6), h: size + 5 };
}
