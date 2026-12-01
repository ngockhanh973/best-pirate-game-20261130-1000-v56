// Shot 4 — THE TALLY. The debrief, per target 4: a cream-to-warm-brown
// gradient panel (60,110)-(920,770), leaving a 360px strip on the right
// where the ship + sea + sky show. Grade A, NEW BEST in gold, the ledger
// that adds to 2,860, the chart + two mini-graphs, three quests ticked,
// and the next voyage as three real choices.
import { PALETTE, pill, rr } from './theme.js';
import { drawSea } from './sea.js';
import { drawChart } from './chart.js';
import { drawPortrait } from './portrait.js';
import { drawLedger } from './ledger.js';
import { drawMiniGraph } from './tally-graph.js';
import { breadthBar } from './panels.js';

export function renderTally(ctx, game) {
  const { state, time, layout } = game;
  drawSea(ctx, 1280, 800, time, state.seed, state.phase);
  // Breadth bar fits: the tally panel starts at y=110, the bar ends at 28.
  layout.breadthBar = breadthBar(ctx, state);
  // Gradient panel: cream at the top, warm brown at the bottom (target 4).
  const g = ctx.createLinearGradient(0, 110, 0, 770);
  g.addColorStop(0, '#F7ECD2');
  g.addColorStop(0.55, '#EFE0BC');
  g.addColorStop(1, '#D3B98A');
  ctx.save();
  rr(ctx, 60, 110, 860, 660, 14);
  ctx.fillStyle = g;
  ctx.fill();
  ctx.lineWidth = 3;
  ctx.strokeStyle = PALETTE.ink;
  ctx.stroke();
  ctx.restore();
  // Grade A medallion.
  ctx.save();
  ctx.beginPath();
  ctx.arc(185, 175, 62, 0, Math.PI * 2);
  ctx.fillStyle = PALETTE.gold;
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = PALETTE.goldDeep;
  ctx.stroke();
  ctx.font = 'bold 84px Georgia, serif';
  ctx.fillStyle = '#FFF8E6';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('A', 185, 178);
  ctx.restore();
  layout.grade = { x: 123, y: 113, w: 124, h: 124 };
  ctx.save();
  ctx.font = 'bold 16px Georgia, serif';
  ctx.fillStyle = PALETTE.ink;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'alphabetic';
  ctx.fillText('VOYAGE GRADE', 185, 262);
  ctx.font = 'bold 56px Georgia, serif';
  ctx.fillText('THE TALLY', 465, 172);
  ctx.font = 'bold 56px Georgia, serif';
  ctx.fillStyle = PALETTE.goldDeep;
  ctx.fillText(`GOLD ${state.gold.toLocaleString('en-US')}`, 465, 232);
  ctx.restore();
  layout.newBest = pill(ctx, 465, 272, '★ NEW BEST', {
    fill: PALETTE.gold, color: PALETTE.ink, stroke: PALETTE.goldDeep, size: 22, h: 40,
  });
  layout.portrait = drawPortrait(ctx, 860, 175, 48);
  ctx.save();
  ctx.font = 'bold 20px Georgia, serif';
  ctx.fillStyle = PALETTE.ink;
  ctx.textAlign = 'center';
  ctx.fillText('ILSA KARROW', 860, 245);
  ctx.font = 'bold 15px Georgia, serif';
  ctx.fillStyle = '#6E5636';
  ctx.fillText('Captain', 860, 268);
  ctx.restore();
  // Left column: chart + mini-graphs + stats + leg + checklist (3 lines).
  layout.chart = drawChart(ctx, 90, 300, 330, 140);
  ctx.save();
  ctx.font = 'italic 16px Georgia, serif';
  ctx.fillStyle = PALETTE.ink;
  ctx.textAlign = 'left';
  ctx.fillText('Copperlaw Reach → Gullrest → Saltpire', 90, 462);
  ctx.restore();
  layout.graphHeel = drawMiniGraph(ctx, 90, 478, 150, 85, 'HEEL (°)', [14, 20, 9], PALETTE.crimson, 5, 22);
  layout.graphWind = drawMiniGraph(ctx, 260, 478, 150, 85, 'WIND kt', [14, 14, 18], '#1E5A6B', 10, 20);
  ctx.save();
  ctx.fillStyle = PALETTE.ink;
  ctx.textAlign = 'left';
  ctx.font = 'bold 18px Georgia, serif';
  ctx.fillText('PORTS 2/6 · KILLS 1 · RELOAD 4.1s', 90, 592);
  ctx.fillText('HULL 31% · HEEL 9° · WIND W 18', 90, 620);
  ctx.fillStyle = PALETTE.crimson;
  ctx.font = 'bold 20px Georgia, serif';
  ctx.fillText('LEG 2 — THROUGH THE STORM', 90, 650);
  ctx.fillStyle = '#2E7D32';
  ctx.font = 'bold 18px Georgia, serif';
  ctx.fillText('✓ REACH GULLREST', 90, 678);
  ctx.fillText('✓ DUMP CARGO', 90, 702);
  ctx.fillText('✓ SINK THE SLOOP', 90, 726);
  ctx.restore();
  // Right column: ledger + wind reads + next voyage (3 choice panels).
  layout.ledger = drawLedger(ctx, 460, 340, 440);
  ctx.save();
  ctx.fillStyle = PALETTE.ink;
  ctx.textAlign = 'left';
  ctx.font = 'bold 18px Georgia, serif';
  ctx.fillText('WIND READS 3/5 · QUESTS 3/3 · GUSTS 26 kt', 460, 648);
  ctx.font = 'bold 22px Georgia, serif';
  ctx.fillText('NEXT VOYAGE — PICK 1 OF 3', 460, 678);
  ctx.restore();
  const nxt = [
    ['1 · SAIL NORTH', 'ICE & IVORY'],
    ['2 · SAIL EAST', 'SPICE & STORM'],
    ['3 · SAIL SOUTH', 'WRECK & GOLD'],
  ];
  layout.next = [];
  nxt.forEach(([a, b], i) => {
    const y = 690 + i * 26;
    ctx.save();
    rr(ctx, 460, y, 440, 24, 8);
    ctx.fillStyle = '#FFF8E6';
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = '#A08B62';
    ctx.stroke();
    ctx.font = 'bold 19px Georgia, serif';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = PALETTE.ink;
    ctx.fillText(a, 474, y + 13);
    ctx.textAlign = 'right';
    ctx.fillStyle = PALETTE.goldDeep;
    ctx.fillText(b, 886, y + 13);
    ctx.restore();
    layout.next.push({ x: 460, y, w: 440, h: 24 });
  });
  return layout;
}
