// TIDEWRAKE shot 2 — port. The decision: pick 1 of 3, and every card shows
// its price in gold, heel and speed. Cacao is picked, the tavern has already
// heard where Fen Rook anchors, and the officers are named.

import { CREAM, INK, INK_SOFT, RED, GOLD, NAVY, panel, pill, text, textL } from './theme.js';
import {
  drawTopBar, drawBottomBar, drawGoal, drawShipPanel, drawReadPill, drawHeadline,
} from './hud.js';

const CARDS = [
  { key: '1', name: 'CACAO', gain: '+12 crates', cost: '-180g', a: 'HEEL 14° → 20°', b: 'SPEED 9.2 → 7.8 kt', note: 'Cheap cacao — load deep, sell far.' },
  { key: '2', name: 'POWDER', gain: '+8 kegs', cost: '-140g', a: 'RELOAD 3.6s → 2.6s', b: 'HEEL 14° → 17°', note: 'Dry powder — the guns stay hungry.' },
  { key: '3', name: 'CREW', gain: '+6 hands', cost: '-200g', a: 'RELOAD 3.6s → 3.1s', b: 'SPEED 9.2 → 9.8 kt', note: 'Six more hands for the guns.' },
];

function drawCard(ctx, x, y, card, picked) {
  const p = panel(ctx, x, y, 300, 200, 12);
  if (picked) {
    ctx.save();
    ctx.lineWidth = 5;
    ctx.strokeStyle = RED;
    ctx.strokeRect(x + 2, y + 2, 296, 196);
    ctx.restore();
  }
  textL(ctx, card.name, x + 20, y + 36, 'bold 26px Georgia, serif', INK);
  text(ctx, `[${card.key}]`, x + 278, y + 36, 'bold 16px Georgia, serif', RED);
  textL(ctx, card.gain, x + 20, y + 78, 'bold 21px Georgia, serif', INK);
  textL(ctx, card.cost, x + 20, y + 106, 'bold 21px Georgia, serif', RED);
  textL(ctx, card.a, x + 20, y + 140, 'bold 16px Georgia, serif', INK);
  textL(ctx, card.b, x + 20, y + 164, 'bold 16px Georgia, serif', INK);
  text(ctx, card.note, x + 150, y + 190, 'italic 14px Georgia, serif', INK_SOFT);
  if (picked) text(ctx, '✓ PICKED', x + 150, y + 214, 'bold 18px Georgia, serif', RED);
  return { ...p, name: card.name, picked };
}

export function renderPort(ctx, game) {
  const { state, layout, images } = game;
  const L = layout;
  L.shot = 2;
  if (images.port) ctx.drawImage(images.port, 0, 0, 1280, 800);
  drawHeadline(ctx, L, 'COPPERLAW REACH', 'COPPERLAW · 2ND OF 6 PORTS · STOCK POWDER BEFORE YOU SAIL', 88);
  drawTopBar(ctx, L, state);
  drawGoal(ctx, L, state);
  drawReadPill(ctx, L, state);
  drawShipPanel(ctx, L, state);
  const cards = [];
  for (let i = 0; i < 3; i += 1) {
    const x = 140 + i * 350;
    cards.push(drawCard(ctx, x, 420, CARDS[i], state.picked === CARDS[i].name));
  }
  L.cards = cards;
  pill(ctx, 140, 640, 1000, 40, NAVY, 'TAVERN TALK — ‘CAPT. FEN ROOK ANCHORS AT SALTPIRE’ · ‘MORROW PAYS 2,200 GOLD FOR HER FLAG’', 'bold 16px Georgia, serif', CREAM, GOLD);
  // Officers: three named faces, each with a job that pays.
  const off = panel(ctx, 140, 692, 380, 54, 10);
  textL(ctx, 'OFFICERS', 152, 706, 'bold 12px Georgia, serif', RED);
  const crew = [
    { n: 'ILSA KARROW', r: 'Captain', c: '#2f4b7c' },
    { n: 'MAREN VOSS', r: 'Sail +12%', c: '#a31621' },
    { n: 'TAREK ORLOV', r: 'Guns +14%', c: '#2f7d32' },
  ];
  crew.forEach((o, i) => {
    const cx = 168 + i * 122;
    ctx.beginPath();
    ctx.arc(cx, 726, 13, 0, Math.PI * 2);
    ctx.fillStyle = o.c;
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = CREAM;
    ctx.stroke();
    text(ctx, '☺', cx, 726, '13px Georgia, serif', CREAM);
    textL(ctx, o.n, cx + 18, 720, 'bold 11px Georgia, serif', INK);
    textL(ctx, o.r, cx + 18, 736, '11px Georgia, serif', INK_SOFT);
  });
  L.officers = off;
  pill(ctx, 540, 692, 200, 54, GOLD, 'SAIL ON →', 'bold 22px Georgia, serif', INK, '#7d5c0a');
  text(ctx, '[Enter]', 640, 730, 'bold 14px Georgia, serif', INK);
  const s2 = panel(ctx, 760, 692, 380, 54, 10);
  text(ctx, '2ND SLOOP · 3.4 nm · HOLDS FIRE', 950, 710, 'bold 15px Georgia, serif', INK);
  text(ctx, 'CRIMSON SLOOP · FEN ROOK · AT ANCHOR', 950, 732, 'bold 14px Georgia, serif', RED);
  L.sloop2 = s2;
  drawBottomBar(ctx, L, state);
  L.camera = { x: 640, y: 400 };
}
