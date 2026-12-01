// LANTERNDUSK identity tokens: one dusk-chart look across all four shots.
// Boldness lives in exactly one place: the giant cream headline + red storm
// banner. Everything else stays quiet parchment, ink and gold.
export const PALETTE = {
  ink: '#221505',
  cream: '#F2E6C9',
  creamDeep: '#E8D9B0',
  gold: '#D9A441',
  goldDeep: '#B57E1F',
  crimson: '#A61E2B',
  crimsonDeep: '#7E1420',
  sea: '#0B2E33',
  dusk: '#141B33',
  panel: '#0E2A30',
  panelLine: '#7A1F28',
  white: '#FFF8E6',
};

export const DISPLAY = 'Georgia, "Times New Roman", serif';
export const BODY = 'Georgia, "Times New Roman", serif';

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

// A centred pill sized by its own text. Returns its box for gap checks.
export function pill(ctx, cx, cy, text, opt = {}) {
  const font = opt.font || `bold ${opt.size || 22}px ${BODY}`;
  ctx.font = font;
  const w = Math.ceil(ctx.measureText(text).width) + (opt.padX || 22) * 2;
  const h = opt.h || 38;
  const x = cx - w / 2;
  const y = cy - h / 2;
  ctx.save();
  ctx.shadowColor = 'rgba(0,0,0,0.45)';
  ctx.shadowBlur = 6;
  ctx.shadowOffsetY = 2;
  rr(ctx, x, y, w, h, h / 2);
  ctx.fillStyle = opt.fill || PALETTE.cream;
  ctx.fill();
  ctx.shadowColor = 'transparent';
  ctx.lineWidth = opt.line || 2;
  ctx.strokeStyle = opt.stroke || PALETTE.ink;
  ctx.stroke();
  ctx.fillStyle = opt.color || PALETTE.ink;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, cx, cy + 1);
  ctx.restore();
  return { x, y, w, h };
}

// Left-anchored pill; same sizing rule as pill().
export function pillLeft(ctx, x, cy, text, opt = {}) {
  const font = opt.font || `bold ${opt.size || 22}px ${BODY}`;
  ctx.font = font;
  const w = Math.ceil(ctx.measureText(text).width) + (opt.padX || 22) * 2;
  const h = opt.h || 38;
  const y = cy - h / 2;
  ctx.save();
  rr(ctx, x, y, w, h, h / 2);
  ctx.fillStyle = opt.fill || PALETTE.cream;
  ctx.fill();
  ctx.lineWidth = opt.line || 2;
  ctx.strokeStyle = opt.stroke || PALETTE.ink;
  ctx.stroke();
  ctx.fillStyle = opt.color || PALETTE.ink;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, x + (opt.padX || 22), cy + 1);
  ctx.restore();
  return { x, y, w, h };
}

export function headline(ctx, text, cx, y, size, color) {
  ctx.save();
  ctx.font = `bold ${size}px ${DISPLAY}`;
  // Measure WITH the headline font set — measuring after restore() reads
  // the previous font and returns a wrong (too narrow) bbox.
  const w = ctx.measureText(text).width;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'alphabetic';
  ctx.shadowColor = 'rgba(0,0,0,0.65)';
  ctx.shadowBlur = 10;
  ctx.shadowOffsetY = 3;
  ctx.fillStyle = color || PALETTE.cream;
  ctx.fillText(text, cx, y);
  ctx.restore();
  return { x: cx - w / 2, y: y - size, w, h: size };
}

export function label(ctx, text, x, y, size, color, align = 'left') {
  ctx.save();
  ctx.font = `bold ${size}px ${BODY}`;
  ctx.fillStyle = color || PALETTE.cream;
  ctx.textAlign = align;
  ctx.textBaseline = 'alphabetic';
  ctx.shadowColor = 'rgba(0,0,0,0.6)';
  ctx.shadowBlur = 4;
  ctx.shadowOffsetY = 1;
  ctx.fillText(text, x, y);
  ctx.restore();
}
