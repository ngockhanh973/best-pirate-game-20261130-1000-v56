// tally-graph.js — the tally's gold graph (the leg, as a line).
// Shot 4's second visual (beside the ledger): gold across the leg —
// 1,240 (sail) → 1,060 (port) → 2,460 (battle) → 2,860 (tally). The dip
// at the port is the CACAO buy (−180); the jump at the battle is the PRIZE
// (+1,400) + the cargo (+640). A parchment panel, a gold line, a dot and
// a label per phase. The numbers are the canon golds — never invented.

export const GOLD_POINTS = [
  { label: 'SAIL', gold: 1240 },
  { label: 'PORT', gold: 1060 },
  { label: 'BATTLE', gold: 2460 },
  { label: 'TALLY', gold: 2860 },
];

// Draw the gold graph in a parchment panel at (x, y, w, h).
// Returns the panel's box.
export function drawTallyGraph(ctx, x, y, w, h) {
  ctx.save();
  ctx.fillStyle = 'rgba(245, 233, 200, 0.96)';
  ctx.strokeStyle = '#D9A441';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, 14);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#A63A2E';
  ctx.font = '900 18px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'top';
  ctx.fillText('GOLD — THE LEG', x + 16, y + 12);
  // Plot area.
  const px0 = x + 20;
  const px1 = x + w - 20;
  const py0 = y + 44;
  const py1 = y + h - 36;
  const min = 900;
  const max = 3000;
  const gx = (i) => px0 + ((px1 - px0) * i) / (GOLD_POINTS.length - 1);
  const gy = (g) => py1 - ((py1 - py0) * (g - min)) / (max - min);
  // Baseline grid (3 faint lines).
  ctx.strokeStyle = 'rgba(90, 58, 34, 0.25)';
  ctx.lineWidth = 1;
  for (let i = 0; i <= 2; i++) {
    const gyLine = py0 + ((py1 - py0) * i) / 2;
    ctx.beginPath();
    ctx.moveTo(px0, gyLine);
    ctx.lineTo(px1, gyLine);
    ctx.stroke();
  }
  // The gold line.
  ctx.strokeStyle = '#D9A441';
  ctx.lineWidth = 4;
  ctx.lineJoin = 'round';
  ctx.beginPath();
  GOLD_POINTS.forEach((p, i) => {
    if (i === 0) ctx.moveTo(gx(i), gy(p.gold));
    else ctx.lineTo(gx(i), gy(p.gold));
  });
  ctx.stroke();
  // Dots + labels (gold above, phase below). Edge labels hug the panel
  // (first left, last right) so none is cut off at the edge.
  GOLD_POINTS.forEach((p, i) => {
    ctx.fillStyle = '#A63A2E';
    ctx.beginPath();
    ctx.arc(gx(i), gy(p.gold), 6, 0, Math.PI * 2);
    ctx.fill();
    ctx.textAlign = i === 0 ? 'left' : i === GOLD_POINTS.length - 1 ? 'right' : 'center';
    ctx.fillStyle = '#241608';
    ctx.font = '900 14px Georgia, serif';
    ctx.fillText(p.gold.toLocaleString('en-US'), gx(i), gy(p.gold) - 22);
    ctx.font = '700 13px Georgia, serif';
    ctx.fillStyle = '#5A3A22';
    ctx.fillText(p.label, gx(i), py1 + 8);
  });
  ctx.restore();
  return { x, y, w, h };
}
