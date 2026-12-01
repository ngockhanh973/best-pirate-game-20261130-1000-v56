// TIDEWRAKE v59 — theme: palette, fonts, and the shared canvas helpers.
// One poster palette: amber (hot) + deep teal (cold) + cream panels.
// Every panel, pill, bar and label in the four shots goes through here,
// so the HUD reads as one game instead of four separate drawings.

export const C = {
  cream: '#f7ecd2',
  cream2: '#efe0b8',
  creamDark: '#d9c48f',
  ink: '#3d2b1a',
  inkSoft: '#5a4630',
  red: '#9b1c1c',
  redBright: '#c22a2a',
  gold: '#b98a1d',
  goldBright: '#d4af37',
  goldPale: '#e8c96a',
  tealDark: '#0d2b33',
  teal: '#14424e',
  tealMid: '#1d5a68',
  white: '#fff8e6',
  black: '#101010',
  shadow: 'rgba(10,20,25,0.45)',
};

export const F = {
  headline: "bold 60px Georgia, 'DejaVu Serif', 'Liberation Serif', serif",
  headlineBig: "bold 76px Georgia, 'DejaVu Serif', 'Liberation Serif', serif",
  headlineHuge: "bold 84px Georgia, 'DejaVu Serif', 'Liberation Serif', serif",
  subhead: "bold 24px Georgia, 'DejaVu Serif', serif",
  title: "bold 16px Arial, 'DejaVu Sans', sans-serif",
  titleRed: "bold 15px Arial, 'DejaVu Sans', sans-serif",
  body: "15px Arial, 'DejaVu Sans', sans-serif",
  bodyBold: "bold 15px Arial, 'DejaVu Sans', sans-serif",
  bodyBig: "bold 17px Arial, 'DejaVu Sans', sans-serif",
  small: "13px Arial, 'DejaVu Sans', sans-serif",
  smallBold: "bold 13px Arial, 'DejaVu Sans', sans-serif",
  tiny: "12px Arial, 'DejaVu Sans', sans-serif",
  cardTitle: "bold 26px Georgia, 'DejaVu Serif', serif",
  cardPrice: "bold 19px Arial, 'DejaVu Sans', sans-serif",
  italic: "italic 14px Georgia, 'DejaVu Serif', serif",
};

// Rounded-rect path, no fill/stroke applied.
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

// Cream panel with a gold border and a soft drop shadow.
export function panel(ctx, x, y, w, h, r = 12) {
  ctx.save();
  ctx.shadowColor = C.shadow;
  ctx.shadowBlur = 10;
  ctx.shadowOffsetY = 3;
  rr(ctx, x, y, w, h, r);
  ctx.fillStyle = C.cream;
  ctx.fill();
  ctx.restore();
  rr(ctx, x, y, w, h, r);
  ctx.lineWidth = 2;
  ctx.strokeStyle = C.gold;
  ctx.stroke();
}

// Dark translucent pill — for control hints and story lines that sit
// directly on the sea, where bare text would wash out.
export function darkPill(ctx, x, y, w, h, alpha = 0.62) {
  ctx.save();
  rr(ctx, x, y, w, h, h / 2);
  ctx.fillStyle = `rgba(8,30,38,${alpha})`;
  ctx.fill();
  ctx.lineWidth = 1.5;
  ctx.strokeStyle = 'rgba(232,201,106,0.85)';
  ctx.stroke();
  ctx.restore();
}

// Gold pill — for primary buttons (SAIL ON, SAIL LEG 3).
export function goldPill(ctx, x, y, w, h) {
  ctx.save();
  ctx.shadowColor = C.shadow;
  ctx.shadowBlur = 8;
  ctx.shadowOffsetY = 2;
  rr(ctx, x, y, w, h, h / 2);
  ctx.fillStyle = C.goldBright;
  ctx.fill();
  ctx.restore();
  rr(ctx, x, y, w, h, h / 2);
  ctx.lineWidth = 2;
  ctx.strokeStyle = '#7a5c10';
  ctx.stroke();
}

// Red pill — for warnings and BEFORE states.
export function redPill(ctx, x, y, w, h) {
  rr(ctx, x, y, w, h, h / 2);
  ctx.fillStyle = C.red;
  ctx.fill();
  ctx.lineWidth = 2;
  ctx.strokeStyle = '#6d1010';
  ctx.stroke();
}

// Plain text with an explicit font, colour and alignment.
export function text(ctx, str, x, y, font, color, align = 'left', baseline = 'alphabetic') {
  ctx.save();
  ctx.font = font;
  ctx.fillStyle = color;
  ctx.textAlign = align;
  ctx.textBaseline = baseline;
  ctx.fillText(str, x, y);
  ctx.restore();
}

// Text with a dark outline so it stays legible over the painting.
export function textStroke(ctx, str, x, y, font, color, align = 'left', outline = 'rgba(20,12,4,0.85)', lw = 5) {
  ctx.save();
  ctx.font = font;
  ctx.textAlign = align;
  ctx.textBaseline = 'alphabetic';
  ctx.lineJoin = 'round';
  ctx.lineWidth = lw;
  ctx.strokeStyle = outline;
  ctx.strokeText(str, x, y);
  ctx.fillStyle = color;
  ctx.fillText(str, x, y);
  ctx.restore();
}

// Horizontal progress bar: dark track, gold fill, thin cream rim.
export function bar(ctx, x, y, w, h, frac, fill = C.goldBright, track = '#4a3a22') {
  const f = Math.max(0, Math.min(1, frac));
  rr(ctx, x, y, w, h, h / 2);
  ctx.fillStyle = track;
  ctx.fill();
  if (f > 0) {
    rr(ctx, x, y, Math.max(h, w * f), h, h / 2);
    ctx.fillStyle = fill;
    ctx.fill();
  }
  rr(ctx, x, y, w, h, h / 2);
  ctx.lineWidth = 1.5;
  ctx.strokeStyle = C.creamDark;
  ctx.stroke();
}

// Fit-check helper: returns true when a string fits a width at a font.
export function fits(ctx, str, font, maxW) {
  ctx.save();
  ctx.font = font;
  const w = ctx.measureText(str).width;
  ctx.restore();
  return w <= maxW;
}
