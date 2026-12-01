// TIDEWRAKE v60 — render-tally (shot 4): the debrief. Ledger + chart + gold graph,
// checklist, next voyage, grade A. v60: "★ NEW BEST" in the subhead (canon: the
// leg IS a new best) so the win reads at 300px like Gullwake's "A NEW BEST FORTUNE!".
import { T, panel, darkPill, goldPill, text, font, sans } from './theme.js';
import { CANON, ledgerOk } from './state.js';
import { drawChart } from './chart.js';
import * as H from './hud.js';

export function renderTally(ctx, S, feel, bg, layout) {
  if (bg) ctx.drawImage(bg, 0, 0, 1280, 800);
  else { ctx.fillStyle = '#3a2a1a'; ctx.fillRect(0, 0, 1280, 800); }

  H.drawBreadth(ctx, S);

  // Headline + subhead (v60: NEW BEST appended — it is the leg's new best).
  text(ctx, 'LEG 2 TALLIED', 40, 170, { f: font('bold', 76), fill: T.white, align: 'left', stroke: 'rgba(20,10,4,0.85)', lw: 7 });
  text(ctx, 'GOLD 2,860 · GRADE A · 1 PRIZE · 1 SLOOP SUNK · ★ NEW BEST', 40, 206, { f: font('bold', 26), fill: T.goldPale, align: 'left', stroke: 'rgba(20,10,4,0.85)', lw: 5 });

  // Grade A circle (diameter 124 — probe contract).
  const gx = 1180, gy = 165, gr = 62;
  ctx.save();
  ctx.beginPath(); ctx.arc(gx, gy, gr, 0, Math.PI * 2);
  ctx.fillStyle = T.cream; ctx.fill();
  ctx.strokeStyle = T.red; ctx.lineWidth = 4; ctx.stroke();
  ctx.fillStyle = T.goldDeep;
  ctx.font = font('bold', 84); ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('A', gx, gy + 4);
  ctx.restore();

  const py = 260, ph = 275;
  // Ledger panel (left).
  panel(ctx, 30, py, 340, ph, 12);
  text(ctx, 'LEDGER — LEG 2', 50, py + 26, { f: sans('bold', 15), fill: T.red, align: 'left' });
  ctx.save();
  ctx.strokeStyle = T.panelBorder; ctx.lineWidth = 1;
  ctx.beginPath(); ctx.moveTo(50, py + 34); ctx.lineTo(350, py + 34); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(50, py + 218); ctx.lineTo(350, py + 218); ctx.stroke();
  ctx.restore();
  CANON.ledger.forEach((r, i) => {
    const y = py + 62 + i * 30;
    text(ctx, r.label, 50, y, { f: sans('bold', 15), fill: T.ink, align: 'left' });
    const vs = (r.v >= 0 ? '+' : '−') + Math.abs(r.v).toLocaleString('en-US');
    text(ctx, vs, 350, y, { f: sans('bold', 15), fill: r.v >= 0 ? '#2a7a2a' : T.red, align: 'right' });
  });
  text(ctx, 'FINAL', 50, py + 248, { f: sans('bold', 17), fill: T.red, align: 'left' });
  text(ctx, '2,860', 350, py + 248, { f: sans('bold', 17), fill: T.red, align: 'right' });

  // Chart panel (centre).
  panel(ctx, 400, py, 380, ph, 12);
  drawChart(ctx, 414, py + 34, 352, ph - 48, { title: 'CHART — 6 PORTS · F6 · 2 OF 12', showYou: true });

  // Gold graph panel (right).
  panel(ctx, 810, py, 340, ph, 12);
  text(ctx, 'GOLD — THE LEG', 830, py + 26, { f: sans('bold', 15), fill: T.red, align: 'left' });
  const gx0 = 850, gy0 = py + 220, gw = 260, gh = 130;
  const maxV = 3000, minV = 900;
  const px = (i) => gx0 + (i * gw) / 3;
  const pyv = (v) => gy0 - ((v - minV) / (maxV - minV)) * gh;
  ctx.save();
  ctx.strokeStyle = 'rgba(107,74,38,0.35)'; ctx.lineWidth = 1;
  for (let i = 0; i <= 2; i++) {
    const y = gy0 - (i * gh) / 2;
    ctx.beginPath(); ctx.moveTo(gx0, y); ctx.lineTo(gx0 + gw, y); ctx.stroke();
  }
  ctx.strokeStyle = T.goldDeep; ctx.lineWidth = 3; ctx.lineJoin = 'round';
  ctx.beginPath();
  CANON.graph.forEach((p, i) => { if (i === 0) ctx.moveTo(px(i), pyv(p.v)); else ctx.lineTo(px(i), pyv(p.v)); });
  ctx.stroke();
  CANON.graph.forEach((p, i) => {
    ctx.beginPath(); ctx.arc(px(i), pyv(p.v), 6, 0, Math.PI * 2);
    ctx.fillStyle = T.red; ctx.fill();
    ctx.strokeStyle = T.white; ctx.lineWidth = 2; ctx.stroke();
    text(ctx, p.v.toLocaleString('en-US'), px(i), pyv(p.v) - 14, { f: sans('bold', 14), fill: T.ink, align: 'center' });
    text(ctx, p.at, px(i), gy0 + 20, { f: sans('bold', 12), fill: T.inkSoft, align: 'center' });
  });
  ctx.restore();

  // Checklist strip.
  darkPill(ctx, 290, 550, 700, 32, 16);
  text(ctx, '✓ REACH GULLREST  ·  ✓ DUMP CARGO  ·  ✓ SINK THE SLOOP', 640, 571, { f: sans('bold', 15), fill: T.white, align: 'center' });

  // Next voyage.
  text(ctx, 'NEXT VOYAGE — PICK 1 OF 3', 640, 612, { f: font('bold', 22), fill: T.goldPale, align: 'center', stroke: 'rgba(20,10,4,0.85)', lw: 4 });
  const voyages = [['1 · SAIL NORTH', 'ICE & IVORY'], ['2 · SAIL EAST', 'SPICE & STORM'], ['3 · SAIL SOUTH', 'WRECK & GOLD']];
  voyages.forEach((v, i) => {
    const x = 200 + i * 300;
    panel(ctx, x, 626, 280, 58, 12);
    text(ctx, v[0], x + 140, 650, { f: sans('bold', 16), fill: T.ink, align: 'center' });
    text(ctx, v[1], x + 140, 672, { f: sans('bold', 13), fill: T.inkSoft, align: 'center' });
  });

  // Best leg button.
  goldPill(ctx, 450, 694, 380, 36, 14);
  text(ctx, 'BEST LEG 2,860 · SAIL LEG 3 →  [Enter]', 640, 717, { f: sans('bold', 16), fill: T.ink, align: 'center' });

  H.drawControls(ctx, 440, 734, 400);
  H.drawBottomBar(ctx, S, 16, 762, 1248, 28);

  const led = ledgerOk();
  layout.grade = { x: gx - gr, y: gy - gr, w: 124, h: 124 };
  layout.headline = 'LEG 2 TALLIED';
  layout.bottomBar = { x: 16, y: 762, w: 1248, h: 28, text: `BALLAST ${S.ballast}t · HEEL ${S.heel}° · WIND ${S.wind} · GOLD ${S.gold.toLocaleString('en-US')} · HULL ${S.hull}%` };
  return layout;
}
