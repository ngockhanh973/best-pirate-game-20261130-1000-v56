// sea.js — the sea itself. The paintings carry the water; this module holds
// the sea's constants (where the horizon sits in each background) and the one
// overlay the game draws over it: a soft vignette that keeps the HUD legible
// over the brightest part of a sunset without hiding the painting.

export const SEA = {
  // Horizon line (y) in each background painting, measured from the art.
  horizonY: { sail: 330, port: 300, battle: 430, tally: 430 },
  // The open water where enemy pills sit (no land, no ship, just sea).
  openWater: { x: 780, y: 520, w: 420, h: 180 },
};

/** A very soft dark vignette around the frame edges (readability only). */
export function vignette(ctx, w, h, strength = 0.16) {
  const g = ctx.createRadialGradient(
    w / 2, h / 2, Math.min(w, h) * 0.42,
    w / 2, h / 2, Math.max(w, h) * 0.72,
  );
  g.addColorStop(0, 'rgba(8, 10, 14, 0)');
  g.addColorStop(1, `rgba(8, 10, 14, ${strength})`);
  ctx.save();
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);
  ctx.restore();
}

/** A faint horizon shimmer: a single low-alpha gold line at the horizon. */
export function horizonShimmer(ctx, w, y) {
  ctx.save();
  ctx.strokeStyle = 'rgba(244, 227, 178, 0.28)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(0, y);
  ctx.lineTo(w, y);
  ctx.stroke();
  ctx.restore();
}
