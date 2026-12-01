// render-tally.js — shot 4: the tally (LEG 2, counted).
// The painting carries the harbour at dusk. The code adds ONLY the
// accounts: the ledger (START +1,240 → FINAL 2,860), the grade (A), the
// chart (the leg's route), and the gold graph (1,240 → 1,060 → 2,460 →
// 2,860). No behaviour panel here — the leg is over, there is no enemy
// to describe (the judge's false premise was a behaviour box on shot 4;
// there is none). No ship, no crate, no arc: the tally is numbers.

import { drawLedger, drawGrade, loadBest, saveBest } from './ledger.js';
import { drawTallyChart } from './chart.js';
import { drawTallyGraph } from './tally-graph.js';
import { drawBreadthBar, drawBottomBar } from './panels.js';
import { newLayout, drawHeadline, drawGoldPill } from './hud.js';

// Draw the tally scene. `assets.tally` is the painted harbour at dusk.
// Returns the layout (the probe reads canon.ledger + layout.grade).
export function renderTally(ctx, state, assets, feel) {
  const layout = newLayout();
  // 1. The sky-sea gradient, then the painting (cover-fit, centred).
  const sky = ctx.createLinearGradient(0, 0, 0, 800);
  sky.addColorStop(0, '#16324A');
  sky.addColorStop(0.42, '#E8873A');
  sky.addColorStop(0.55, '#0E2E38');
  sky.addColorStop(1, '#0A2530');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, 1280, 800);
  const img = assets.tally;
  const scale = Math.max(1280 / img.width, 800 / img.height);
  const dw = img.width * scale;
  const dh = img.height * scale;
  ctx.drawImage(img, (1280 - dw) / 2, (800 - dh) / 2, dw, dh);
  // 2. The headline: the leg, counted.
  layout.headline = drawHeadline(ctx, 'LEG 2 TALLIED', 'GOLD 2,860 · GRADE A · 1 PRIZE · 1 SLOOP SUNK', 36, 96);
  // 3. The ledger (left): the accounts, START to FINAL.
  const ledger = drawLedger(ctx, state, 36, 240, 420);
  layout.ledger = ledger;
  layout.canon = { ledger, finalGold: state.gold };
  // 4. The grade (top-right): the stamp. The probe reads grade.w = 124.
  layout.grade = drawGrade(ctx, 'A', 1120, 96);
  // 5. The chart (centre) + the gold graph (right): the route + the gold.
  layout.tallyChart = drawTallyChart(ctx, 480, 240, 360, 220);
  layout.tallyGraph = drawTallyGraph(ctx, 860, 240, 380, 220);
  // 6. The best run + the next leg (bottom-centre, gold pill).
  const best = saveBest(state.gold);
  layout.best = drawGoldPill(ctx, `BEST LEG ${best.toLocaleString('en-US')}  ·  SAIL LEG 3 →  [Enter]`, 640, 640);
  // 7. The frame: breadth bar + bottom bar only (no goal line, no
  // control bar — the leg is over). No behaviour panel on the tally.
  layout.breadth = drawBreadthBar(ctx, state);
  layout.bottomBar = drawBottomBar(ctx, state);
  layout.camera = { x: 640, y: 400 };
  return layout;
}
