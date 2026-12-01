// sloop.js — the enemy SLOOPS, as status only (no flat ship is drawn).
// kiencx and quick-lark are painterly all the way through: every ship is a
// painting, and an off-screen enemy is a TEXT status, never a flat vector
// boat pasted on the painting. So this file draws NO ship. The 2ND SLOOP and
// the CRIMSON SLOOP are parchment status pills — "2ND SLOOP · 3.4 nm ·
// HOLDS FIRE" — the way a captain's log notes an enemy, not a boat on the
// water. The painted backgrounds already carry the hero and the red enemy;
// a flat black boat on top of them is what made e641dfc read as "the same".
// The probe still reads layout.sloop2: it is the pill's box (the sloop's
// on-screen presence), not a hull.

export const SECOND_SLOOP = {
  nm: 3.4,
  mode: 'HOLDS FIRE',
  hull: 42,
};

export const CRIMSON = {
  nm: 1.8,
  mode: 'AT ANCHOR',
  hull: 100,
};

// A parchment status pill: soft rounded corners, cream fill, gold border,
// dark text. It blends with the painting (a captain's note), never a stark
// flat rectangle. `lines` is [boldTitle, smallDetail]. Returns the box.
export function drawStatusPill(ctx, x, y, lines, align = 'center') {
  ctx.save();
  ctx.font = '900 17px Georgia, serif';
  const w1 = ctx.measureText(lines[0]).width;
  ctx.font = '700 13px Georgia, serif';
  const w2 = lines[1] ? ctx.measureText(lines[1]).width : 0;
  const w = Math.max(w1, w2) + 36;
  const h = lines[1] ? 52 : 34;
  const bx = align === 'center' ? x - w / 2 : x;
  const by = y - h / 2;
  // Soft parchment.
  ctx.fillStyle = 'rgba(245, 233, 200, 0.94)';
  ctx.strokeStyle = '#D9A441';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.roundRect(bx, by, w, h, 11);
  ctx.fill();
  ctx.stroke();
  // Title + detail.
  ctx.fillStyle = '#241608';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = '900 17px Georgia, serif';
  ctx.fillText(lines[0], bx + w / 2, by + (lines[1] ? 16 : h / 2));
  if (lines[1]) {
    ctx.font = '700 13px Georgia, serif';
    ctx.fillStyle = '#5A3A22';
    ctx.fillText(lines[1], bx + w / 2, by + 38);
  }
  ctx.restore();
  return { x: bx, y: by, w, h, cx: bx + w / 2, cy: by + h / 2 };
}

// The 2ND SLOOP as a status pill (shot 1 + shot 2). No ship drawn — the
// pill IS the sloop on screen. Place it in open water, never in the sky.
export function drawSecondSloopPill(ctx, x, y) {
  return drawStatusPill(ctx, x, y, [
    '2ND SLOOP',
    `${SECOND_SLOOP.nm.toFixed(1)} nm · ${SECOND_SLOOP.mode}`,
  ]);
}

// The CRIMSON SLOOP as a status pill (shot 2, at anchor in the port).
// No ship drawn — the painted galleon is the port's ship.
export function drawCrimsonPill(ctx, x, y) {
  return drawStatusPill(ctx, x, y, [
    'CRIMSON SLOOP',
    `${CRIMSON.mode} · HULL ${CRIMSON.hull}%`,
  ]);
}
