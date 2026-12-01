// hud.js — the HUD assembler (the common frame around every shot).
// Every shot shares a frame: the breadth bar (top), the goal line, the
// bottom bar, and the control bar. This file draws that frame and the big
// headline, and hands the render a layout object to fill with the shot's
// own boxes (the probe reads it). The frame is parchment + gold, never
// stark flat rectangles — it is the chart-table the painting sits on.
// No ship, no crate, no arc is drawn here; the renders add those.

import {
  drawBreadthBar,
  drawGoalLine,
  drawBottomBar,
  drawControlBar,
} from './panels.js';

// A fresh, empty layout object for the probe (the render fills it).
export function newLayout() {
  return {};
}

// The big headline: a two-line title, the first line huge (≥80px) so it
// reads at a glance at 300px. Cream text with a dark shadow, over the sky.
// Returns the headline box (headlinePx is the first line's size).
export function drawHeadline(ctx, title, subtitle, x, y) {
  ctx.save();
  ctx.textAlign = 'left';
  ctx.textBaseline = 'top';
  // Shadow (dark, offset) then cream — readable over sun and sea.
  ctx.font = '900 84px Georgia, serif';
  ctx.fillStyle = 'rgba(20, 12, 4, 0.75)';
  ctx.fillText(title, x + 4, y + 5);
  ctx.fillStyle = '#F5E9C8';
  ctx.fillText(title, x, y);
  const w = ctx.measureText(title).width;
  ctx.font = '700 24px Georgia, serif';
  ctx.fillStyle = 'rgba(20, 12, 4, 0.75)';
  ctx.fillText(subtitle, x + 3, y + 92);
  ctx.fillStyle = '#F2C14E';
  ctx.fillText(subtitle, x, y + 90);
  ctx.restore();
  return { x, y, w, h: 124, text: title, headlinePx: 84 };
}

// The common frame: breadth bar + goal line + bottom bar + control bar.
// Returns the four boxes (the render merges them into the layout).
export function drawCommonHud(ctx, state) {
  const breadth = drawBreadthBar(ctx, state);
  const goal = drawGoalLine(ctx, state);
  const bottomBar = drawBottomBar(ctx, state);
  const control = drawControlBar(ctx, 640, 740);
  return { breadth, goal, bottomBar, control };
}

// A red banner pill (for the BEFORE/AFTER pills and the storm warning):
// dark red fill, cream text, soft corners. Used by the battle render for
// the two BEFORE/AFTER pills (v54's strength, restored).
export function drawRedPill(ctx, text, x, y, align = 'center') {
  ctx.save();
  ctx.font = '900 16px Georgia, serif';
  const w = ctx.measureText(text).width + 36;
  const h = 34;
  const bx = align === 'center' ? x - w / 2 : x;
  ctx.fillStyle = 'rgba(166, 58, 46, 0.95)';
  ctx.beginPath();
  ctx.roundRect(bx, y, w, h, 10);
  ctx.fill();
  ctx.fillStyle = '#F5E9C8';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, bx + w / 2, y + h / 2 + 1);
  ctx.restore();
  return { x: bx, y, w, h, text };
}

// A gold pill (for the AFTER pill and the wind-reads pill): gold fill,
// dark text. The pair (red BEFORE + gold AFTER) is the before/after.
export function drawGoldPill(ctx, text, x, y, align = 'center') {
  ctx.save();
  ctx.font = '900 16px Georgia, serif';
  const w = ctx.measureText(text).width + 36;
  const h = 34;
  const bx = align === 'center' ? x - w / 2 : x;
  ctx.fillStyle = 'rgba(242, 193, 78, 0.96)';
  ctx.beginPath();
  ctx.roundRect(bx, y, w, h, 10);
  ctx.fill();
  ctx.fillStyle = '#241608';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, bx + w / 2, y + h / 2 + 1);
  ctx.restore();
  return { x: bx, y, w, h, text };
}
