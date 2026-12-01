// Shot 2 — COPPERLAW REACH. The decision: pick 1 of 3, the utility scores
// behind the choice, Ilsa at the table, the officers aboard (real data,
// with their bonuses), the second black sloop visible on the horizon
// (not just a text label), and one pill holding both the heel change and
// the cargo it buys.
import { OFFICERS } from './state.js';
import { PALETTE, headline, label, pill, rr } from './theme.js';
import { drawSea } from './sea.js';
import { drawRain } from './storm.js';
import { drawShip } from './ship.js';
import { drawSloop } from './sloop.js';
import { drawPortrait } from './portrait.js';
import { stormBanner, breadthBar } from './panels.js';
import { drawHud } from './hud.js';
import { BUY_OPTIONS } from './decisions.js';

function buyCard(ctx, x, y, w, h, opt, picked) {
  ctx.save();
  // Gradient fill (cream -> darker cream), not flat — target 2.
  const g = ctx.createLinearGradient(0, y, 0, y + h);
  g.addColorStop(0, PALETTE.cream);
  g.addColorStop(1, '#E2CFA0');
  rr(ctx, x, y, w, h, 12);
  ctx.fillStyle = g;
  ctx.fill();
  ctx.lineWidth = picked ? 5 : 2.5;
  ctx.strokeStyle = picked ? PALETTE.crimson : PALETTE.ink;
  ctx.stroke();
  const cx = x + w / 2;
  ctx.fillStyle = PALETTE.ink;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'alphabetic';
  ctx.font = 'bold 38px Georgia, serif';
  ctx.fillText(opt.id, cx, y + 62);
  ctx.font = 'bold 27px Georgia, serif';
  ctx.fillStyle = PALETTE.goldDeep;
  ctx.fillText(opt.gain, cx, y + 104);
  ctx.font = 'bold 56px Georgia, serif';
  ctx.fillStyle = PALETTE.crimson;
  ctx.fillText(`-${opt.cost}g`, cx, y + 172);
  ctx.strokeStyle = PALETTE.ink;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(x + 30, y + 200);
  ctx.lineTo(x + w - 30, y + 200);
  ctx.stroke();
  // Fit the tradeoff lines inside the card: measure, shrink the font
  // until the widest line fits (composite lesson: measure before placing).
  ctx.fillStyle = PALETTE.ink;
  let lineSize = 21;
  ctx.font = `bold ${lineSize}px Georgia, serif`;
  const maxLineW = w - 24;
  while (lineSize > 14 && opt.lines.some((line) => ctx.measureText(line).width > maxLineW)) {
    lineSize -= 1;
    ctx.font = `bold ${lineSize}px Georgia, serif`;
  }
  opt.lines.forEach((line, i) => ctx.fillText(line, cx, y + 240 + i * 32));
  ctx.font = 'bold 20px Georgia, serif';
  ctx.fillStyle = PALETTE.crimson;
  ctx.fillText(`Press ${opt.key} to buy`, cx, y + h - 22);
  ctx.restore();
  if (picked) {
    pill(ctx, cx, y, '✓ PICKED', { fill: '#2E7D32', color: '#FFF8E6', stroke: '#1B5E20', size: 19, h: 32 });
  }
  return { x, y, w, h };
}

// Simple officer portrait (circle face + hat + eyes + smile), hat colour
// per officer — the target-2 strip. Ilsa uses the real portrait instead.
function officerFace(ctx, cx, cy, r, hat) {
  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.fillStyle = '#E8B98A';
  ctx.fill();
  ctx.lineWidth = 2;
  ctx.strokeStyle = PALETTE.ink;
  ctx.stroke();
  ctx.beginPath();
  ctx.ellipse(cx, cy - r * 0.55, r * 1.05, r * 0.45, 0, Math.PI, 0);
  ctx.fillStyle = hat;
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(cx - r * 0.9, cy - r * 0.55);
  ctx.lineTo(cx + r * 0.9, cy - r * 0.55);
  ctx.lineTo(cx, cy - r * 1.25);
  ctx.closePath();
  ctx.fillStyle = hat;
  ctx.fill();
  ctx.fillStyle = PALETTE.ink;
  ctx.beginPath();
  ctx.arc(cx - r * 0.35, cy - r * 0.1, r * 0.09, 0, Math.PI * 2);
  ctx.arc(cx + r * 0.35, cy - r * 0.1, r * 0.09, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = PALETTE.ink;
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.arc(cx, cy + r * 0.25, r * 0.3, 0.15 * Math.PI, 0.85 * Math.PI);
  ctx.stroke();
  ctx.restore();
}

function officersStrip(ctx, y) {
  const x = 220, w = 760, h = 36;
  ctx.save();
  const g = ctx.createLinearGradient(0, y, 0, y + h);
  g.addColorStop(0, PALETTE.cream);
  g.addColorStop(1, '#E2CFA0');
  rr(ctx, x, y, w, h, 18);
  ctx.fillStyle = g;
  ctx.fill();
  ctx.lineWidth = 2;
  ctx.strokeStyle = PALETTE.ink;
  ctx.stroke();
  ctx.restore();
  const hats = ['#2E4A7A', '#5A1F1F', '#1E3A5F'];
  const slots = [250, 500, 750];
  const out = [];
  OFFICERS.forEach((o, i) => {
    const cx = slots[i];
    if (i === 0) {
      const p = drawPortrait(ctx, cx, y + h / 2, 14);
      out.push(p);
    } else {
      officerFace(ctx, cx, y + h / 2, 14, hats[i]);
      out.push({ x: cx - 14, y: y + h / 2 - 14, w: 28, h: 28 });
    }
    // Compact tag ("Sail +12%", "Guns +14%") + shrink-to-fit: the old
    // full "MAREN VOSS · Sail Master +12% reach" ran into the next
    // officer's portrait and the third ran past the strip's end.
    const text = `${o.name} · ${o.tag}`;
    const textX = cx + 20;
    const nextX = i < 2 ? slots[i + 1] - 14 : x + w - 8;
    const maxW = nextX - textX;
    let size = 15;
    ctx.font = `bold ${size}px Georgia, serif`;
    while (size > 11 && ctx.measureText(text).width > maxW) {
      size -= 1;
      ctx.font = `bold ${size}px Georgia, serif`;
    }
    ctx.save();
    ctx.font = `bold ${size}px Georgia, serif`;
    ctx.fillStyle = PALETTE.ink;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText(text, textX, y + h / 2 + 1);
    ctx.restore();
  });
  return { x, y, w, h, officers: out };
}

export function renderPort(ctx, game) {
  const { state, time, layout } = game;
  drawSea(ctx, 1280, 800, time, state.seed, state.phase);
  drawRain(ctx, 1280, 800, time, 40);
  layout.breadthBar = breadthBar(ctx, state);
  // Goal chain (top-centre gap between the HUD cards): the current goal.
  // Short enough to fit the 360-920 gap between the cards (the old
  // 55-char line ran under both cards).
  label(ctx, 'GOAL ▸ SEA LORD 1/6 MORROW — STOCK POWDER', 640, 50, 16, PALETTE.gold, 'center');
  // Headline: fit between the HUD cards (shipCard ends x=360, statCard
  // starts x=920 — the old 64px "COPPERLAW REACH" ran under both cards
  // and read "OPPERLAW REAC"). Measure and shrink until it fits the gap.
  let hSize = 64;
  ctx.font = `bold ${hSize}px Georgia, serif`;
  while (hSize > 40 && ctx.measureText('COPPERLAW REACH').width > 540) {
    hSize -= 2;
    ctx.font = `bold ${hSize}px Georgia, serif`;
  }
  layout.headline = headline(ctx, 'COPPERLAW REACH', 640, 108, hSize, PALETTE.cream);
  ctx.save();
  ctx.font = 'italic 26px Georgia, serif';
  ctx.fillStyle = PALETTE.cream;
  ctx.textAlign = 'center';
  ctx.shadowColor = 'rgba(0,0,0,0.6)';
  ctx.shadowBlur = 4;
  ctx.fillText('Cheap cacao — load deep, sell far.', 640, 142);
  ctx.restore();
  // Shortened banner: the old "... · SAIL BEFORE IT HITS" pill was wider
  // than the card gap, so both ends hid under the HUD cards.
  layout.storm = stormBanner(ctx, 640, 169, 'STORM BREWING NE — GUSTS 26 kt');
  layout.pick = pill(ctx, 650, 218, 'PICK 1 OF 3 — GOLD 1,240', { size: 22 });
  layout.enemy = pill(ctx, 1050, 218, 'ENEMY CLOSING — 4.5 nm', { size: 22 });
  layout.windReads = pill(ctx, 1150, 102, 'WIND READS 2/5', { size: 22 });
  layout.portrait = drawPortrait(ctx, 95, 285, 55);
  pill(ctx, 95, 360, 'ILSA KARROW', { size: 20, h: 34 });
  label(ctx, 'CAPTAIN', 95, 392, 15, PALETTE.ink, 'center');
  layout.cards = BUY_OPTIONS.map((opt, i) => {
    const x = 190 + i * 310;
    return buyCard(ctx, x, 255, 300, 375, opt, state.picked === opt.id);
  });
  // Labels centred over the sloop (x=1200), clear of the CREW card
  // (ends x=1110) — the old right-aligned labels at x=1180 ran onto it.
  // The sloop sits ON the waterline (harbour sea starts ~575 here):
  // hull in the water, labels above its mast (the cards are left, the
  // crimson sloop is below — no room for labels there).
  label(ctx, '2ND SLOOP', 1200, 486, 20, PALETTE.white, 'center');
  label(ctx, '3.4 nm', 1200, 510, 20, PALETTE.white, 'center');
  // The second sloop as a VISIBLE ship (bug 5), not just a text label.
  layout.sloop2 = drawSloop(ctx, 1180, 575, 0.55, 'black');
  const { x: ox, y: oy } = game.offset;
  ctx.save();
  ctx.translate(ox, oy);
  layout.miniShip = drawShip(ctx, 90, 660, 14, 0.32);
  layout.sloop = drawSloop(ctx, 1180, 630, 0.85, 'crimson');
  label(ctx, 'CRIMSON SLOOP', 1180, 712, 20, PALETTE.white, 'center');
  ctx.restore();
  // ONE pill holding the heel change AND the cargo it buys.
  const px = 640;
  const py = 672;
  ctx.save();
  rr(ctx, px - 202, py - 32, 404, 64, 32);
  ctx.fillStyle = PALETTE.cream;
  ctx.fill();
  ctx.lineWidth = 2;
  ctx.strokeStyle = PALETTE.ink;
  ctx.stroke();
  ctx.fillStyle = PALETTE.ink;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = 'bold 23px Georgia, serif';
  ctx.fillText('HEEL 14° → 20°', px, py - 14);
  ctx.font = 'bold 21px Georgia, serif';
  ctx.fillText('CACAO 12 · POWDER 8 · CREW 24', px, py + 14);
  ctx.restore();
  layout.onePill = { x: px - 202, y: py - 32, w: 404, h: 64 };
  layout.sailOn = pill(ctx, 1030, 672, 'SAIL ON', {
    fill: PALETTE.crimson, color: PALETTE.white, stroke: PALETTE.crimsonDeep, size: 24, h: 40,
  });
  layout.officers = officersStrip(ctx, 712);
  Object.assign(layout, drawHud(ctx, state));
  return layout;
}
