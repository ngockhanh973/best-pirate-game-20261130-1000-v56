// render-port.js — shot 2: the port (COPPERLAW REACH).
// The painting carries the harbour and the docked galleon. The code adds
// ONLY the HUD and the decisions — never a flat miniShip (the user circled
// it and it is GONE), never a flat sloop. The 2ND SLOOP and the CRIMSON
// SLOOP are TEXT pills in the harbour water, never boats. The CACAO count
// is 24 EVERYWHERE in this shot (after the purchase) — the ship panel, the
// bottom bar, the cards. No pill says 12.

import { drawSecondSloopPill, drawCrimsonPill } from './sloop.js';
import { drawShipPanel } from './panels.js';
import { newLayout, drawHeadline, drawCommonHud, drawGoldPill } from './hud.js';
import { drawPortCards } from './decisions.js';
import { drawPortrait } from './portrait.js';
import { OFFICERS } from './level.js';

// The officers strip: three portraits + names + roles, in a parchment
// panel. Returns the strip's box (the probe reads layout.officers).
function drawOfficersStrip(ctx, x, y, w, h) {
  ctx.save();
  ctx.fillStyle = 'rgba(245, 233, 200, 0.94)';
  ctx.strokeStyle = '#D9A441';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, 14);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#A63A2E';
  ctx.font = '900 15px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'top';
  ctx.fillText('OFFICERS', x + 14, y + 10);
  OFFICERS.forEach((o, i) => {
    const ox = x + 120 + i * 170;
    drawPortrait(ctx, o.face, ox, y + 48, 22);
    ctx.fillStyle = '#241608';
    ctx.font = '900 14px Georgia, serif';
    ctx.textAlign = 'left';
    ctx.fillText(o.name, ox + 30, y + 34);
    ctx.fillStyle = '#5A3A22';
    ctx.font = '700 12px Georgia, serif';
    ctx.fillText(o.role, ox + 30, y + 54);
  });
  ctx.restore();
  return { x, y, w, h };
}

// Draw the port scene. `assets.port` is the painted harbour.
// Returns the layout (the probe reads it). No miniShip, no flat sloop.
export function renderPort(ctx, state, assets, feel) {
  const layout = newLayout();
  // 1. The sky-sea gradient, then the painting (cover-fit, centred).
  const sky = ctx.createLinearGradient(0, 0, 0, 800);
  sky.addColorStop(0, '#16324A');
  sky.addColorStop(0.42, '#E8873A');
  sky.addColorStop(0.55, '#0E2E38');
  sky.addColorStop(1, '#0A2530');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, 1280, 800);
  const img = assets.port;
  const scale = Math.max(1280 / img.width, 800 / img.height);
  const dw = img.width * scale;
  const dh = img.height * scale;
  ctx.drawImage(img, (1280 - dw) / 2, (800 - dh) / 2, dw, dh);
  // 2. The headline: the port's name + the stock-up goal.
  layout.headline = drawHeadline(ctx, 'COPPERLAW REACH', 'PORT 2/6 · STOCK POWDER BEFORE YOU SAIL', 36, 96);
  // 3. The ship panel (top-right): CACAO 24 — the AFTER-purchase count,
  // the same 24 the cards and the bottom bar imply. Never 12 here.
  layout.shipPanel = drawShipPanel(ctx, state, 940, 96);
  // 4. The three cargo cards (centre): CACAO / POWDER / CREW.
  layout.cards = drawPortCards(ctx, state, 180, 280, 920, 150);
  // 5. The officers strip (bottom, left of the SAIL ON button).
  layout.officers = drawOfficersStrip(ctx, 180, 620, 620, 90);
  // 6. The SAIL ON button (bottom-centre-right, gold — clear of the
  // officers strip, which ends at x=800).
  layout.sailOn = drawGoldPill(ctx, 'SAIL ON →  [Enter]', 920, 660);
  // 7. The two sloops as TEXT pills in the harbour water (right side),
  // never boats, never in the sky. The 2ND SLOOP pill is layout.sloop2.
  layout.sloop2 = drawSecondSloopPill(ctx, 1140, 590);
  layout.crimson = drawCrimsonPill(ctx, 1140, 680);
  // 8. The common frame (breadth, goal, bottom, control). The bottom
  // bar's text carries HEEL 20 (the probe reads it).
  const common = drawCommonHud(ctx, state);
  layout.breadth = common.breadth;
  layout.goal = common.goal;
  layout.bottomBar = common.bottomBar;
  layout.control = common.control;
  layout.camera = { x: 640, y: 400 };
  return layout;
}
