// TIDEWRAKE v59 — render-port: shot 2, the decision. PICK 1 OF 3 at
// Copperlaw Reach: cacao, powder or crew, each with its price and its
// trade-off in heel, speed and reload — so the choice is legible in
// numbers, not just flavour. Officers with names and bonuses below,
// SAIL ON to leave, the Crimson Sloop at anchor on the right.
//
// v59 changes vs v58: every card prints its trade-off line (HEEL / SPEED /
// RELOAD), the cards are taller to hold it, and the empty sea between the
// cards and the officers becomes a TAVERN TALK strip — a rumour that
// names the enemy, the next port and the prize (all canon numbers).

import { C, F, panel, darkPill, goldPill, text, textStroke } from './theme.js';
import { drawBreadth, drawGoal, drawShipPanel, drawBottomBar, drawControls, drawSloop2 } from './hud.js';
import { OFFERS, OFFICERS } from './state.js';

const CARD_Y = 300;
const CARD_H = 240;
const CARD_W = 310;

export function renderPort(ctx, game) {
  const s = game.state;
  const L = game.layout;
  ctx.drawImage(game.images.port, 0, 0, 1280, 800);

  drawBreadth(ctx, s);
  drawGoal(ctx, 'GOAL ▶ STOCK POWDER', 'NOW: POWDER 8/8 STOCKED · NEXT: SAIL · FULL GUNS', 1);
  drawShipPanel(ctx, s);

  // Left-aligned headline: a centred 76px headline reaches the ship
  // panel and covers SPEED 7.8 kt; left-aligned it clears the panel.
  textStroke(ctx, 'COPPERLAW REACH', 40, 228, F.headlineBig, C.white, 'left');
  textStroke(ctx, 'PORT 2/6 · STOCK POWDER BEFORE YOU SAIL', 40, 264, F.subhead, C.goldPale, 'left');
  L.headline = 'COPPERLAW REACH';
  L.headlinePx = 100;

  // Three offer cards. CACAO is the canon pick.
  L.cards = [];
  const xs = [200, 520, 840];
  for (let i = 0; i < 3; i++) {
    const o = OFFERS[i];
    const x = xs[i];
    const picked = s.picked === o.key;
    panel(ctx, x, CARD_Y, CARD_W, CARD_H, 12);
    if (picked) {
      ctx.save();
      ctx.beginPath();
      ctx.rect(x, CARD_Y, CARD_W, CARD_H);
      ctx.lineWidth = 4;
      ctx.strokeStyle = C.red;
      ctx.stroke();
      ctx.restore();
    }
    text(ctx, o.title, x + 20, CARD_Y + 40, F.cardTitle, C.ink, 'left');
    text(ctx, `[${i + 1}]`, x + CARD_W - 20, CARD_Y + 40, F.bodyBold, C.red, 'right');
    text(ctx, o.amount, x + 20, CARD_Y + 72, F.bodyBig, C.ink, 'left');
    text(ctx, o.price, x + 20, CARD_Y + 100, F.cardPrice, C.red, 'left');
    // The trade-off: what this buy does to the ship. The decision, in numbers.
    text(ctx, o.trade, x + 20, CARD_Y + 132, F.smallBold, C.inkSoft, 'left');
    text(ctx, o.flavor, x + 20, CARD_Y + 160, F.italic, C.inkSoft, 'left');
    if (picked) {
      text(ctx, '✓ PICKED', x + CARD_W / 2, CARD_Y + CARD_H - 22, F.bodyBig, C.red, 'center');
    }
    L.cards.push({ x, y: CARD_Y, w: CARD_W, h: CARD_H, key: o.key });
  }

  // Tavern talk: fills the sea between the cards and the officers with a
  // rumour that points at the next leg (canon: Morrow pays 2,200 gold).
  darkPill(ctx, 200, 556, 880, 34, 0.62);
  text(ctx, "TAVERN TALK — 'THE CRIMSON SLOOP ANCHORS AT SALTPIRE' · 'MORROW PAYS 2,200 GOLD FOR HER FLAG'", 640, 578, F.smallBold, C.white, 'center');

  // Officers strip: faces with names and bonuses.
  panel(ctx, 145, 606, 580, 96, 12);
  text(ctx, 'OFFICERS', 165, 630, F.titleRed, C.red, 'left');
  const ox = [165, 350, 535];
  for (let i = 0; i < 3; i++) {
    drawFace(ctx, ox[i] + 18, 662, OFFICERS[i].name);
    text(ctx, OFFICERS[i].name, ox[i] + 44, 656, F.smallBold, C.ink, 'left');
    text(ctx, OFFICERS[i].role, ox[i] + 44, 678, F.small, C.inkSoft, 'left');
  }
  L.officers = { x: 145, y: 606, w: 580, h: 96 };

  // SAIL ON + the two threat pills on the right.
  goldPill(ctx, 745, 632, 240, 48);
  text(ctx, 'SAIL ON →  [Enter]', 865, 663, F.bodyBig, C.ink, 'center');
  L.sailOn = { x: 745, y: 632, w: 240, h: 48 };
  panel(ctx, 1060, 606, 204, 52, 10);
  text(ctx, '2ND SLOOP', 1162, 628, F.bodyBold, C.ink, 'center');
  text(ctx, '3.4 nm · HOLDS FIRE', 1162, 648, F.small, C.inkSoft, 'center');
  L.sloop2 = { x: 1060, y: 606, w: 204, h: 52 };
  panel(ctx, 1060, 668, 204, 52, 10);
  text(ctx, 'CRIMSON SLOOP', 1162, 690, F.bodyBold, C.ink, 'center');
  text(ctx, 'AT ANCHOR · HULL 100%', 1162, 710, F.small, C.inkSoft, 'center');
  L.crimson = { x: 1060, y: 668, w: 204, h: 52 };

  drawControls(ctx, 722);
  L.bottomBar = drawBottomBar(ctx, s);
}

// A simple officer face: skin circle, hat band, eyes. Distinct per
// officer by hat colour — Ilsa (dark), Maren (red), Tarek (gold).
function drawFace(ctx, cx, cy, name) {
  const hat = name === 'ILSA KARROW' ? '#2a2a4a' : name === 'MAREN VOSS' ? '#8b1a1a' : '#b98a1d';
  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, 20, 0, Math.PI * 2);
  ctx.fillStyle = '#e8b98a';
  ctx.fill();
  ctx.lineWidth = 2;
  ctx.strokeStyle = C.gold;
  ctx.stroke();
  // Hat.
  ctx.beginPath();
  ctx.arc(cx, cy - 4, 20, Math.PI, 0);
  ctx.fillStyle = hat;
  ctx.fill();
  ctx.fillRect(cx - 20, cy - 8, 40, 6);
  // Eyes + smile.
  ctx.fillStyle = C.ink;
  ctx.beginPath();
  ctx.arc(cx - 7, cy + 2, 2, 0, Math.PI * 2);
  ctx.arc(cx + 7, cy + 2, 2, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(cx, cy + 8, 6, 0.15 * Math.PI, 0.85 * Math.PI);
  ctx.lineWidth = 1.5;
  ctx.strokeStyle = C.ink;
  ctx.stroke();
  ctx.restore();
}
