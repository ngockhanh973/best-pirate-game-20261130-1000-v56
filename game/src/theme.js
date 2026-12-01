// TIDEWRAKE theme: one poster palette. Cream panels, dark ink, one red, one gold.
// A panel is one job; text never leaves its panel; the sea stays the brightest thing.

export const CREAM = '#f6efdc';
export const CREAM_DARK = '#e9dfc2';
export const INK = '#1c2433';
export const INK_SOFT = '#3d4657';
export const BROWN = '#3a2a1a';
export const RED = '#a31621';
export const RED_BRIGHT = '#c1272d';
export const GOLD = '#d4a017';
export const GOLD_DEEP = '#9a7414';
export const NAVY = '#1a2332';
export const NAVY_SOFT = '#232f45';
export const TEAL = '#2ec4b6';
export const TEAL_BRIGHT = '#5eead4';
export const GREEN = '#2f7d32';

export const SERIF = 'Georgia, "Times New Roman", serif';
export const SANS = 'system-ui, -apple-system, "Segoe UI", sans-serif';

export function clamp(v, a, b) {
  return v < a ? a : v > b ? b : v;
}

export function rr(ctx, x, y, w, h, r) {
  const rad = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rad, y);
  ctx.arcTo(x + w, y, x + w, y + h, rad);
  ctx.arcTo(x + w, y + h, x, y + h, rad);
  ctx.arcTo(x, y + h, x, y, rad);
  ctx.arcTo(x, y, x + w, y, rad);
  ctx.closePath();
}

/** Cream panel with a dark border. Returns its rect. */
export function panel(ctx, x, y, w, h, r = 12) {
  rr(ctx, x, y, w, h, r);
  ctx.fillStyle = CREAM;
  ctx.fill();
  ctx.lineWidth = 3;
  ctx.strokeStyle = BROWN;
  ctx.stroke();
  return { x, y, w, h };
}

/** Dark navy panel (charts, pills that must sit on the sea). Returns its rect. */
export function darkPanel(ctx, x, y, w, h, r = 12) {
  rr(ctx, x, y, w, h, r);
  ctx.fillStyle = NAVY;
  ctx.fill();
  ctx.lineWidth = 3;
  ctx.strokeStyle = GOLD_DEEP;
  ctx.stroke();
  return { x, y, w, h };
}

/** Centered text. font is a full CSS font string. */
export function text(ctx, str, x, y, font, color, align = 'center') {
  ctx.font = font;
  ctx.fillStyle = color;
  ctx.textAlign = align;
  ctx.textBaseline = 'middle';
  ctx.fillText(str, x, y);
}

/** Left-aligned text. */
export function textL(ctx, str, x, y, font, color) {
  text(ctx, str, x, y, font, color, 'left');
}

/** A pill with centered text. Returns its rect. */
export function pill(ctx, x, y, w, h, fill, str, font, color, border = null) {
  rr(ctx, x, y, w, h, h / 2);
  ctx.fillStyle = fill;
  ctx.fill();
  if (border) {
    ctx.lineWidth = 2;
    ctx.strokeStyle = border;
    ctx.stroke();
  }
  text(ctx, str, x + w / 2, y + h / 2 + 1, font, color);
  return { x, y, w, h, text: str };
}

/** A thin gold ring (the hero marker). */
export function ring(ctx, cx, cy, rx, ry, color = GOLD, width = 3) {
  ctx.beginPath();
  ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
  ctx.lineWidth = width;
  ctx.strokeStyle = color;
  ctx.stroke();
}

/** A progress bar inside a panel. */
export function bar(ctx, x, y, w, h, frac, fill, back = '#c9bd97') {
  rr(ctx, x, y, w, h, h / 2);
  ctx.fillStyle = back;
  ctx.fill();
  const fw = Math.max(h, w * clamp(frac, 0, 1));
  rr(ctx, x, y, fw, h, h / 2);
  ctx.fillStyle = fill;
  ctx.fill();
}
