// TIDEWRAKE v61 — palette and canvas drawing helpers.
// One job: every panel, pill, headline and label in the game shares these.
export const W = 1280;
export const H = 800;
export const INK = '#2b2118';
export const CREAM = '#f7ead0';
export const CREAM2 = '#efe0bd';
export const NAVY = '#1d2b45';
export const NAVY2 = '#24365a';
export const GOLD = '#d9a441';
export const GOLD2 = '#e8b64c';
export const RED = '#a33327';
export const RED2 = '#8e2f23';
export const GREEN = '#2e6b34';
export const SERIF = 'Georgia, "Times New Roman", serif';
export const SANS = '"Trebuchet MS", Verdana, sans-serif';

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

// Cream panel: the game's paper. opts: {fill, border, lw, shadow}
export function panel(ctx, x, y, w, h, opts = {}) {
  ctx.save();
  if (opts.shadow !== false) {
    ctx.shadowColor = 'rgba(20,12,4,0.45)';
    ctx.shadowBlur = 10;
    ctx.shadowOffsetY = 3;
  }
  rr(ctx, x, y, w, h, opts.r ?? 12);
  ctx.fillStyle = opts.fill ?? CREAM;
  ctx.fill();
  ctx.shadowColor = 'transparent';
  ctx.lineWidth = opts.lw ?? 2;
  ctx.strokeStyle = opts.border ?? '#6b4f2a';
  ctx.stroke();
  ctx.restore();
}

// Dark navy panel with a gold rim, for enemy labels and controls.
export function darkPanel(ctx, x, y, w, h, opts = {}) {
  ctx.save();
  ctx.shadowColor = 'rgba(20,12,4,0.5)';
  ctx.shadowBlur = 10;
  ctx.shadowOffsetY = 3;
  rr(ctx, x, y, w, h, opts.r ?? 12);
  ctx.fillStyle = opts.fill ?? NAVY;
  ctx.fill();
  ctx.shadowColor = 'transparent';
  ctx.lineWidth = opts.lw ?? 2;
  ctx.strokeStyle = opts.border ?? GOLD;
  ctx.stroke();
  ctx.restore();
}

export function txt(ctx, s, x, y, size, color, font = SANS, align = 'left', weight = '') {
  ctx.save();
  ctx.font = `${weight ? weight + ' ' : ''}${size}px ${font}`;
  ctx.fillStyle = color;
  ctx.textAlign = align;
  ctx.textBaseline = 'alphabetic';
  ctx.fillText(s, x, y);
  ctx.restore();
}

// Big poetic headline: cream serif with a heavy dark outline.
export function headline(ctx, s, cx, y, size = 92) {
  ctx.save();
  ctx.font = `900 ${size}px ${SERIF}`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'alphabetic';
  ctx.lineJoin = 'round';
  ctx.strokeStyle = 'rgba(30,16,6,0.9)';
  ctx.lineWidth = Math.max(6, size / 11);
  ctx.strokeText(s, cx, y);
  ctx.fillStyle = '#fdf6e3';
  ctx.fillText(s, cx, y);
  ctx.restore();
}

// Gold sub-headline with a dark outline.
export function goldline(ctx, s, cx, y, size = 30) {
  ctx.save();
  ctx.font = `900 ${size}px ${SERIF}`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'alphabetic';
  ctx.lineJoin = 'round';
  ctx.strokeStyle = 'rgba(30,16,6,0.9)';
  ctx.lineWidth = Math.max(4, size / 8);
  ctx.strokeText(s, cx, y);
  ctx.fillStyle = GOLD2;
  ctx.fillText(s, cx, y);
  ctx.restore();
}

// Small red section label inside a cream panel.
export function sectionLabel(ctx, s, x, y, size = 17) {
  txt(ctx, s, x, y, size, RED, SANS, 'left', 'bold');
}

// A thin progress bar with a label above it. fill is 0..1.
export function labeledBar(ctx, x, y, w, label, fill, opts = {}) {
  txt(ctx, label, x, y, opts.labelSize ?? 15, INK, SANS, 'left', 'bold');
  const bx = x;
  const by = y + 6;
  const bh = opts.barH ?? 10;
  rr(ctx, bx, by, w, bh, 5);
  ctx.fillStyle = '#cbb98d';
  ctx.fill();
  if (fill > 0) {
    rr(ctx, bx, by, Math.max(8, w * fill), bh, 5);
    ctx.fillStyle = opts.fillColor ?? GOLD;
    ctx.fill();
  }
  ctx.lineWidth = 1.5;
  ctx.strokeStyle = '#6b4f2a';
  rr(ctx, bx, by, w, bh, 5);
  ctx.stroke();
  return { x: bx, y: by, w, h: bh };
}
