// TIDEWRAKE v60 — render-port (shot 2): the decision. PICK 1 OF 3 at Copperlaw
// Reach, with officers, tavern talk and the sail-on call. v60: the ship panel
// moves right + down so the headline never touches it (v59: "SPEED 7.8 kt" cut).
import { T, panel, darkPill, goldPill, text, font, sans } from './theme.js';
import { CANON } from './state.js';
import * as H from './hud.js';

const CARDS = [
  { key: '1', name: 'CACAO', gain: '+12 crates', cost: '−180g', trade: 'HEEL 14°→20° · SPEED 9.2→7.8 kt', flavor: 'Cheap cacao — load deep, sell far.', picked: true },
  { key: '2', name: 'POWDER', gain: '+8 kegs', cost: '−140g', trade: 'RELOAD 3.6s→1.6s · HEEL 14°→17°', flavor: 'Dry powder — the guns stay hungry.', picked: false },
  { key: '3', name: 'CREW', gain: '+6 hands', cost: '−200g', trade: 'RELOAD 3.6s→2.6s · SPEED 9.2→9.8 kt', flavor: 'Six more hands — the guns never sleep.', picked: false },
];

export function renderPort(ctx, S, feel, bg, layout) {
  if (bg) ctx.drawImage(bg, 0, 0, 1280, 800);
  else { ctx.fillStyle = '#2a2a3a'; ctx.fillRect(0, 0, 1280, 800); }

  H.drawBreadth(ctx, S);
  H.drawGoal(ctx, S, 16, 72, 540, 64, 'GOAL ▶ STOCK POWDER', 'POWDER 8/8 STOCKED', 'SAIL · FULL GUNS');
  // v60: ship panel at x=964 (right edge 1264) — clear of the 72px headline.
  H.drawShipPanel(ctx, S, 964, 80, 300, 118);

  // Headline (place name) + subhead, centred. 60px — at 72px the final "H"
  // of REACH reached the ship panel and cut "SPEED 7.8 kt" (v59's bug).
  text(ctx, 'COPPERLAW REACH', 640, 240, { f: font('bold', 60), fill: T.white, align: 'center', stroke: 'rgba(20,10,4,0.85)', lw: 7 });
  text(ctx, 'PORT 2/6 · STOCK POWDER BEFORE YOU SAIL', 640, 274, { f: font('bold', 26), fill: T.goldPale, align: 'center', stroke: 'rgba(20,10,4,0.85)', lw: 5 });

  // Three buy cards.
  const cardY = 310, cardH = 250, cardW = 300, gap = 20;
  const x0 = (1280 - (3 * cardW + 2 * gap)) / 2;
  const cards = [];
  CARDS.forEach((c, i) => {
    const x = x0 + i * (cardW + gap);
    ctx.save();
    if (c.picked) { ctx.shadowColor = 'rgba(179,39,30,0.7)'; ctx.shadowBlur = 14; }
    panel(ctx, x, cardY, cardW, cardH, 14);
    ctx.restore();
    if (c.picked) {
      ctx.save();
      ctx.strokeStyle = T.red; ctx.lineWidth = 3;
      ctx.strokeRect(x + 3, cardY + 3, cardW - 6, cardH - 6);
      ctx.restore();
    }
    text(ctx, c.name, x + 20, cardY + 44, { f: font('bold', 30), fill: T.ink, align: 'left' });
    text(ctx, `[${c.key}]`, x + cardW - 20, cardY + 40, { f: sans('bold', 16), fill: T.red, align: 'right' });
    text(ctx, c.gain, x + 20, cardY + 80, { f: sans('bold', 18), fill: T.ink, align: 'left' });
    text(ctx, c.cost, x + 20, cardY + 108, { f: sans('bold', 20), fill: T.red, align: 'left' });
    text(ctx, c.trade, x + 20, cardY + 140, { f: sans('bold', 14), fill: T.ink, align: 'left' });
    text(ctx, c.flavor, x + 20, cardY + 168, { f: font('italic', 15), fill: T.inkSoft, align: 'left' });
    if (c.picked) text(ctx, '✓ PICKED', x + cardW / 2, cardY + 218, { f: sans('bold', 18), fill: T.red, align: 'center' });
    cards.push({ x, y: cardY, w: cardW, h: cardH, name: c.name });
  });

  // Tavern talk strip.
  darkPill(ctx, x0, 580, 3 * cardW + 2 * gap, 36, 18);
  text(ctx, "TAVERN TALK — 'THE CRIMSON SLOOP ANCHORS AT SALTPIRE' · 'MORROW PAYS 2,200 GOLD FOR HER FLAG'", 640, 603, { f: sans('bold', 14), fill: T.goldPale, align: 'center' });

  // Officers strip (3 named officers with bonuses).
  panel(ctx, 170, 640, 560, 90, 12);
  text(ctx, 'OFFICERS', 190, 664, { f: sans('bold', 14), fill: T.red, align: 'left' });
  const offX = [190, 370, 550];
  CANON.officers.forEach((o, i) => {
    const cx = offX[i] + 22, cy = 694;
    ctx.save();
    ctx.beginPath(); ctx.arc(cx, cy, 20, 0, Math.PI * 2);
    ctx.fillStyle = ['#2a4a7a', '#7a2a2a', '#8a6a20'][i]; ctx.fill();
    ctx.strokeStyle = T.gold; ctx.lineWidth = 2; ctx.stroke();
    // Simple face.
    ctx.fillStyle = '#f2c89b';
    ctx.beginPath(); ctx.arc(cx, cy + 2, 11, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = T.ink;
    ctx.beginPath(); ctx.arc(cx - 4, cy, 1.8, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(cx + 4, cy, 1.8, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
    text(ctx, o.name, cx + 28, cy - 2, { f: sans('bold', 14), fill: T.ink, align: 'left' });
    text(ctx, o.role, cx + 28, cy + 16, { f: sans('bold', 12), fill: T.inkSoft, align: 'left' });
  });

  // SAIL ON button.
  goldPill(ctx, 760, 655, 200, 60, 16);
  text(ctx, 'SAIL ON →  [Enter]', 860, 693, { f: sans('bold', 18), fill: T.ink, align: 'center' });

  // Enemy pills (right column, clear of the bottom bar).
  panel(ctx, 1010, 640, 240, 52, 12);
  text(ctx, '2ND SLOOP', 1130, 662, { f: sans('bold', 15), fill: T.ink, align: 'center' });
  text(ctx, '3.4 nm · HOLDS FIRE', 1130, 682, { f: sans('bold', 13), fill: T.inkSoft, align: 'center' });
  panel(ctx, 1010, 700, 240, 52, 12);
  text(ctx, 'CRIMSON SLOOP', 1130, 722, { f: sans('bold', 15), fill: T.red, align: 'center' });
  text(ctx, 'AT ANCHOR · HULL 100%', 1130, 742, { f: sans('bold', 13), fill: T.inkSoft, align: 'center' });

  H.drawControls(ctx, 440, 718, 400);
  const bb = H.drawBottomBar(ctx, S);

  layout.bottomBar = { x: 16, y: 756, w: 1248, h: 32, text: bb.text };
  layout.sloop2 = { x: 1010, y: 640, w: 240, h: 52 };
  layout.officers = { x: 170, y: 640, w: 560, h: 90 };
  layout.cards = cards;
  layout.headline = 'COPPERLAW REACH';
  layout.shipPanel = { x: 964, y: 80, w: 300, h: 118 };
  return layout;
}
