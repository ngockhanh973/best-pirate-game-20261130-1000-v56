// panels.js — the HUD's information panels, in parchment.
// kiencx's HUD is panels too — but parchment panels, not stark flat
// rectangles. Every panel here is cream parchment with soft rounded
// corners and a gold border, so it reads as a captain's chart-table, not
// a diagram pasted on a painting. Dark navy is reserved for the sea chart
// itself (a chart IS dark sea). Nothing here draws a ship, a crate, or
// an arc — those live in their own modules (and the flat ones are gone).

// A parchment panel: cream fill, gold border, soft corners. Returns the box.
export function parchment(ctx, x, y, w, h, alpha = 0.94) {
  ctx.save();
  ctx.fillStyle = `rgba(245, 233, 200, ${alpha})`;
  ctx.strokeStyle = '#D9A441';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, 12);
  ctx.fill();
  ctx.stroke();
  ctx.restore();
  return { x, y, w, h };
}

// A dark panel (for the chart and for text that must sit on the sea).
export function darkPanel(ctx, x, y, w, h, alpha = 0.82) {
  ctx.save();
  ctx.fillStyle = `rgba(11, 43, 51, ${alpha})`;
  ctx.strokeStyle = '#D9A441';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, 12);
  ctx.fill();
  ctx.stroke();
  ctx.restore();
  return { x, y, w, h };
}

// The top breadth bar: LEG 2 · PORTS x/6 · QUESTS 3/9 · SEA LORDS 1/6 ·
// PRIZES x · KILLS x. QUESTS and SEA LORDS are the leg's canon (3 of 9
// quests done, 1 of 6 lords — Morrow is the current lord); PORTS and
// KILLS come from the state; PRIZES track KILLS (one prize per sloop).
export function drawBreadthBar(ctx, state) {
  const text = `LEG ${state.leg}  ·  PORTS ${state.ports}/${state.portsTotal}  ·  QUESTS 3/9  ·  SEA LORDS 1/6  ·  PRIZES ${state.kills}  ·  KILLS ${state.kills}`;
  ctx.save();
  parchment(ctx, 16, 10, 1248, 34, 0.92);
  ctx.fillStyle = '#241608';
  ctx.font = '800 16px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, 640, 28);
  ctx.restore();
  return { x: 16, y: 10, w: 1248, h: 34, text };
}

// The goal line: GOAL ▸ SEA LORD 1/6 MORROW — SINK THE SLOOP / STOCK
// POWDER. A gold pill under the breadth bar, legible at a glance.
export function drawGoalLine(ctx, state) {
  const goal =
    state.phase === 'port'
      ? 'GOAL ▸ STOCK POWDER — BUY 8 KEGS BEFORE YOU SAIL'
      : 'GOAL ▸ SEA LORD 1/6 MORROW — SINK THE SLOOP';
  ctx.save();
  ctx.fillStyle = 'rgba(217, 164, 65, 0.95)';
  ctx.beginPath();
  ctx.roundRect(16, 52, 640, 30, 10);
  ctx.fill();
  ctx.fillStyle = '#241608';
  ctx.font = '900 15px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText(goal, 30, 68);
  ctx.restore();
  return { x: 16, y: 52, w: 640, h: 30, text: goal };
}

// The behaviour panel: what the enemy DOES (thresholds, never the current
// distance). CLOSES INSIDE 5.0 NM · ATTACKS INSIDE 2.5 NM · FLEES BELOW
// 50% HULL. ("FLEES BELOW 42%" is wrong — 42 is her current hull.)
export function drawBehaviourPanel(ctx, x, y) {
  const box = parchment(ctx, x, y, 360, 92);
  ctx.save();
  ctx.fillStyle = '#A63A2E';
  ctx.font = '900 14px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'top';
  ctx.fillText('ENEMY BEHAVIOUR', x + 14, y + 10);
  ctx.fillStyle = '#241608';
  ctx.font = '700 14px Georgia, serif';
  ctx.fillText('CLOSES INSIDE 5.0 NM', x + 14, y + 32);
  ctx.fillText('ATTACKS INSIDE 2.5 NM', x + 14, y + 52);
  ctx.fillText('FLEES BELOW 50% HULL', x + 14, y + 72);
  ctx.restore();
  return { ...box, text: 'ENEMY BEHAVIOUR CLOSES INSIDE 5.0 NM ATTACKS INSIDE 2.5 NM FLEES BELOW 50% HULL' };
}

// The guns line: 5 BALLS / VOLLEY · RELOAD 3.6s/4.1s · POWDER FOR 8/6
// VOLLEYS. One parchment strip, the gun crew's numbers.
export function drawGunsLine(ctx, state, x, y, w) {
  const box = parchment(ctx, x, y, w, 32);
  const text = `5 BALLS / VOLLEY  ·  RELOAD ${state.reload.toFixed(1)}s  ·  POWDER FOR ${state.powder} VOLLEYS`;
  ctx.save();
  ctx.fillStyle = '#241608';
  ctx.font = '800 15px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, x + w / 2, y + 17);
  ctx.restore();
  return { ...box, text };
}

// The bottom bar: the ship's numbers — BALLAST, HEEL, WIND, GOLD, HULL.
// The probe reads bottomBar.text (shot 1 needs 'BALLAST 44t', shot 2
// needs 'HEEL 20'). One parchment strip across the bottom.
export function drawBottomBar(ctx, state) {
  const text = `BALLAST ${state.ballast}t  ·  HEEL ${state.heel}°  ·  WIND ${state.wind}  ·  GOLD ${state.gold}  ·  HULL ${state.hull}%`;
  ctx.save();
  parchment(ctx, 16, 748, 1248, 34, 0.92);
  ctx.fillStyle = '#241608';
  ctx.font = '800 16px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, 640, 766);
  ctx.restore();
  return { x: 16, y: 748, w: 1248, h: 34, text };
}

// The control bar: WASD HELM · SPACE FIRE · C DUMP · 1/2/3 BOARD.
// Small, bottom, above the bottom bar — the keys, not a panel.
export function drawControlBar(ctx, x, y) {
  const text = 'WASD HELM  ·  SPACE FIRE  ·  C DUMP  ·  1/2/3 BOARD';
  ctx.save();
  ctx.fillStyle = 'rgba(245, 233, 200, 0.9)';
  ctx.font = '700 13px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, x, y);
  ctx.restore();
  return { x: x - 200, y: y - 10, w: 400, h: 20, text };
}

// The storm banner: a red strip when the storm is up (shot 1 + battle).
export function drawStormBanner(ctx, text, x, y, w) {
  ctx.save();
  ctx.fillStyle = 'rgba(166, 58, 46, 0.95)';
  ctx.beginPath();
  ctx.roundRect(x, y, w, 30, 10);
  ctx.fill();
  ctx.fillStyle = '#F5E9C8';
  ctx.font = '900 15px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, x + w / 2, y + 16);
  ctx.restore();
  return { x, y, w, h: 30, text };
}

// The ship panel (battle): the hero's numbers + the enemy's hull.
// CACAO, HULL, POWDER, SPEED — the panel the BEFORE/AFTER pills sit by.
export function drawShipPanel(ctx, state, x, y) {
  const box = parchment(ctx, x, y, 300, 132);
  ctx.save();
  ctx.fillStyle = '#A63A2E';
  ctx.font = '900 15px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'top';
  ctx.fillText('LANTERNDUSK', x + 14, y + 10);
  ctx.fillStyle = '#241608';
  ctx.font = '700 15px Georgia, serif';
  ctx.fillText(`HULL ${state.hull}%`, x + 14, y + 34);
  ctx.fillText(`CACAO ${state.cacao}`, x + 14, y + 56);
  ctx.fillText(`POWDER ${state.powder} VOLLEYS`, x + 14, y + 78);
  ctx.fillText(`SPEED ${state.speed.toFixed(1)} kt`, x + 14, y + 100);
  ctx.restore();
  return { ...box, text: `LANTERNDUSK HULL ${state.hull}% CACAO ${state.cacao} POWDER ${state.powder} SPEED ${state.speed}` };
}
