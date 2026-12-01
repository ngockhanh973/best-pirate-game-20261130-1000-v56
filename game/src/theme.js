// theme.js — palette, fonts and the parchment-panel drawing helpers.
// Every HUD element in the game is drawn through these helpers so the whole
// interface shares one look: warm parchment, gold rules, dark ink text.

export const COLORS = {
  parchment: '#f6ead0',
  parchmentDeep: '#ecd9ac',
  parchmentDark: '#d9c08a',
  gold: '#c9a227',
  goldDeep: '#8a6d1f',
  goldSoft: '#e3c766',
  ink: '#2a1f14',
  inkSoft: '#4a3a28',
  inkFaint: '#6b5636',
  red: '#8b2e2e',
  redBright: '#b03a3a',
  redSoft: '#c25a4a',
  teal: '#0b2b33',
  tealDark: '#071e24',
  tealMid: '#14424e',
  cream: '#fff6e0',
  white: '#ffffff',
  green: '#2e7d32',
  greenSoft: '#3d8b40',
  sky: '#f4e3b2',
};

export const FONTS = {
  headline: '"Georgia", "Times New Roman", serif',
  body: '"Georgia", "Times New Roman", serif',
  small: '"Trebuchet MS", "Verdana", sans-serif',
};

/** Path a rounded rectangle without stroking or filling it. */
export function roundRectPath(ctx, x, y, w, h, r) {
  const rr = Math.max(0, Math.min(r, w / 2, h / 2));
  ctx.beginPath();
  ctx.moveTo(x + rr, y);
  ctx.lineTo(x + w - rr, y);
  ctx.arcTo(x + w, y, x + w, y + rr, rr);
  ctx.lineTo(x + w, y + h - rr);
  ctx.arcTo(x + w, y + h, x + w - rr, y + h, rr);
  ctx.lineTo(x + rr, y + h);
  ctx.arcTo(x, y + h, x, y + h - rr, rr);
  ctx.lineTo(x, y + rr);
  ctx.arcTo(x, y, x + rr, y, rr);
  ctx.closePath();
}

/** A parchment panel: cream fill, gold border, soft drop shadow. */
export function panel(ctx, x, y, w, h, opts = {}) {
  const r = opts.radius ?? 10;
  const fill = opts.fill ?? COLORS.parchment;
  const border = opts.border ?? COLORS.gold;
  const borderWidth = opts.borderWidth ?? 2;
  if (opts.shadow !== false) {
    ctx.save();
    ctx.shadowColor = 'rgba(10, 8, 4, 0.45)';
    ctx.shadowBlur = 10;
    ctx.shadowOffsetY = 3;
    roundRectPath(ctx, x, y, w, h, r);
    ctx.fillStyle = fill;
    ctx.fill();
    ctx.restore();
  } else {
    roundRectPath(ctx, x, y, w, h, r);
    ctx.fillStyle = fill;
    ctx.fill();
  }
  roundRectPath(ctx, x, y, w, h, r);
  ctx.lineWidth = borderWidth;
  ctx.strokeStyle = border;
  ctx.stroke();
  if (opts.innerLine) {
    roundRectPath(ctx, x + 4, y + 4, w - 8, h - 8, Math.max(0, r - 4));
    ctx.lineWidth = 1;
    ctx.strokeStyle = 'rgba(138, 109, 31, 0.45)';
    ctx.stroke();
  }
}

/** A small centred pill with one line of text; returns its width. */
export function pill(ctx, cx, y, text, opts = {}) {
  const font = opts.font ?? `bold ${opts.size ?? 16}px ${FONTS.body}`;
  const padX = opts.padX ?? 14;
  const h = opts.height ?? 30;
  ctx.save();
  ctx.font = font;
  const tw = ctx.measureText(text).width;
  const w = tw + padX * 2;
  const x = cx - w / 2;
  panel(ctx, x, y, w, h, {
    radius: h / 2,
    fill: opts.fill ?? COLORS.parchment,
    border: opts.border ?? COLORS.gold,
    borderWidth: opts.borderWidth ?? 2,
    shadow: opts.shadow ?? false,
  });
  ctx.fillStyle = opts.color ?? COLORS.ink;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, cx, y + h / 2 + 1);
  ctx.restore();
  return w;
}

/** Draw text with a font string, colour and alignment in one call. */
export function drawText(ctx, str, x, y, opts = {}) {
  ctx.save();
  ctx.font = opts.font ?? `bold ${opts.size ?? 16}px ${FONTS.body}`;
  ctx.fillStyle = opts.color ?? COLORS.ink;
  ctx.textAlign = opts.align ?? 'left';
  ctx.textBaseline = opts.baseline ?? 'alphabetic';
  if (opts.shadow) {
    ctx.shadowColor = opts.shadowColor ?? 'rgba(0,0,0,0.55)';
    ctx.shadowBlur = opts.shadowBlur ?? 4;
    ctx.shadowOffsetY = opts.shadowOffsetY ?? 2;
  }
  if (opts.outline) {
    ctx.lineWidth = opts.outlineWidth ?? 3;
    ctx.strokeStyle = opts.outline;
    ctx.lineJoin = 'round';
    ctx.strokeText(str, x, y);
  }
  ctx.fillText(str, x, y);
  ctx.restore();
}

/** A big headline with a dark outline so it reads over bright paintings. */
export function headline(ctx, str, x, y, size) {
  drawText(ctx, str, x, y, {
    font: `bold ${size}px ${FONTS.headline}`,
    color: COLORS.cream,
    shadow: true,
    shadowColor: 'rgba(20, 10, 2, 0.75)',
    shadowBlur: 8,
    shadowOffsetY: 3,
    outline: 'rgba(30, 18, 6, 0.65)',
    outlineWidth: 4,
  });
}

/** A gold subhead under a headline. */
export function subhead(ctx, str, x, y, size = 24) {
  drawText(ctx, str, x, y, {
    font: `bold ${size}px ${FONTS.headline}`,
    color: COLORS.goldSoft,
    shadow: true,
    shadowColor: 'rgba(20, 10, 2, 0.7)',
    shadowBlur: 5,
    shadowOffsetY: 2,
    outline: 'rgba(30, 18, 6, 0.55)',
    outlineWidth: 3,
  });
}

/** A thin horizontal progress bar (gold fill on a dark track). */
export function progressBar(ctx, x, y, w, h, frac, opts = {}) {
  const f = Math.max(0, Math.min(1, frac));
  ctx.save();
  roundRectPath(ctx, x, y, w, h, h / 2);
  ctx.fillStyle = opts.track ?? 'rgba(20, 14, 6, 0.55)';
  ctx.fill();
  if (f > 0) {
    roundRectPath(ctx, x, y, Math.max(h, w * f), h, h / 2);
    ctx.fillStyle = opts.fill ?? COLORS.gold;
    ctx.fill();
  }
  roundRectPath(ctx, x, y, w, h, h / 2);
  ctx.lineWidth = 1.5;
  ctx.strokeStyle = opts.border ?? COLORS.gold;
  ctx.stroke();
  ctx.restore();
}
