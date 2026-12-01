// TIDEWRAKE wind: the sea is a chart. Six wind lanes run across the water,
// bright enough to read at a glance, each numbered like a yard line on a
// chart (28-33), and the lane the shot rides carries its bonus on the lane
// itself. The wind is the map: read it and the shot bends with it.

import { TEAL, TEAL_BRIGHT, NAVY, CREAM, GOLD, pill, text } from './theme.js';

export const LANE_BONUS_KN = 2.2;
export const LANE_YARDS = [28, 29, 30, 31, 32, 33];
export const LANE_COUNT = 6;

/** The six lanes across the sea, each a long diagonal with a yard number. */
export function windLanes() {
  const lanes = [];
  for (let i = 0; i < LANE_COUNT; i += 1) {
    lanes.push({
      x1: 40, y1: 392 + i * 30,
      x2: 1240, y2: 412 + i * 30,
      yard: LANE_YARDS[i],
    });
  }
  return lanes;
}

/**
 * Draw the lanes bright over the sea and number them. The middle lane (the
 * one the shot rides) carries the bonus tag on the lane, clear of the arc.
 * Records layout.windLanes for the probe.
 */
export function drawWindLanes(ctx, layout, laneBonus = LANE_BONUS_KN) {
  const lanes = windLanes();
  ctx.save();
  ctx.lineCap = 'round';
  for (let i = 0; i < lanes.length; i += 1) {
    const l = lanes[i];
    // Bright outer glow, then a crisp teal core: visible over sun and smoke.
    ctx.strokeStyle = TEAL_BRIGHT;
    ctx.globalAlpha = 0.35;
    ctx.lineWidth = 7;
    ctx.beginPath();
    ctx.moveTo(l.x1, l.y1);
    ctx.lineTo(l.x2, l.y2);
    ctx.stroke();
    ctx.globalAlpha = 1;
    ctx.strokeStyle = TEAL;
    ctx.lineWidth = 3;
    ctx.setLineDash([18, 10]);
    ctx.beginPath();
    ctx.moveTo(l.x1, l.y1);
    ctx.lineTo(l.x2, l.y2);
    ctx.stroke();
    ctx.setLineDash([]);
    // Yard number on the lane, left end, in a dark chip that reads at 300px.
    const tag = pill(ctx, l.x1 + 6, l.y1 - 13, 46, 26, NAVY, String(l.yard), 'bold 16px Georgia, serif', CREAM, GOLD);
    l.label = tag;
  }
  ctx.restore();
  // The bonus tag rides the lower lanes, right of centre, clear of the arc
  // (above it), the second sloop pill (left of it) and the enemy (right).
  const tag = pill(ctx, 880, 516, 218, 34, NAVY, `WIND LANE · +${laneBonus.toFixed(1)} kn`, 'bold 17px Georgia, serif', CREAM, GOLD);
  layout.windLanes = {
    count: lanes.length,
    numbered: lanes.every((l) => typeof l.yard === 'number'),
    bright: true,
    lanes: lanes.map((l) => ({ yard: l.yard, x1: l.x1, y1: l.y1, x2: l.x2, y2: l.y2 })),
    tag,
  };
  return lanes;
}

/** The wind line for a state: point, knots, point of sail, lane bonus, veer. */
export function windLine(s) {
  const point = s.windPoint === 'NW' ? 'BEAM REACH' : 'CLOSE HAUL';
  return {
    point,
    lane: `LANE +${LANE_BONUS_KN.toFixed(1)} kn`,
    veer: s.windPoint === 'NW' ? 'VEERS IN 18 h' : 'VEERED AS CALLED',
  };
}
