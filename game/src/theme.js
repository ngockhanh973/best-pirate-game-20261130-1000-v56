// TIDEWRAKE v60 — theme: poster palette (amber sunset + deep teal sea + cream panels).
// One job: colours, fonts, and the shared panel/pill/text primitives every shot draws with.
export const T = {
  cream: '#f7ead0', cream2: '#efe0bd', creamDark: '#e2cd9e',
  ink: '#2b1d0e', inkSoft: '#4a3421', brown: '#6b4a26',
  gold: '#f5b942', goldDeep: '#d99a1f', goldPale: '#ffd97a',
  red: '#b3271e', redBright: '#d43a2a', redDark: '#7d1a12',
  navy: '#0e2a3a', navy2: '#12394f', teal: '#0f5b5e',
  white: '#fff8e8', black: '#101010',
  panelBorder: '#8a6a35', panelShadow: 'rgba(20,12,4,0.45)',
};

export function font(weight, size, family = 'Georgia, "Times New Roman", serif') {
  return `${weight} ${size}px ${family}`;
}
export function sans(weight, size) {
  return `${weight} ${size}px "Trebuchet MS", Verdana, sans-serif`;
}

// Cream rounded panel with a brown border and a soft drop shadow.
export function panel(ctx, x, y, w, h, r = 12) {
  ctx.save();
  ctx.shadowColor = T.panelShadow; ctx.shadowBlur = 10; ctx.shadowOffsetY = 3;
  ctx.fillStyle = T.cream;
  ctx.strokeStyle = T.panelBorder; ctx.lineWidth = 2;
  roundRect(ctx, x, y, w, h, r); ctx.fill(); ctx.stroke();
  ctx.restore();
}

// Dark navy pill (for enemy names, controls, banners).
export function darkPill(ctx, x, y, w, h, r = 14) {
  ctx.save();
  ctx.fillStyle = 'rgba(10,32,46,0.92)';
  ctx.strokeStyle = T.gold; ctx.lineWidth = 1.5;
  roundRect(ctx, x, y, w, h, r); ctx.fill(); ctx.stroke();
  ctx.restore();
}

// Gold pill (for SAIL ON / NEW BEST / picked states).
export function goldPill(ctx, x, y, w, h, r = 14) {
  ctx.save();
  ctx.fillStyle = T.gold;
  ctx.strokeStyle = '#8a5a10'; ctx.lineWidth = 2;
  roundRect(ctx, x, y, w, h, r); ctx.fill(); ctx.stroke();
  ctx.restore();
}

// Red pill (for BEFORE / warnings).
export function redPill(ctx, x, y, w, h, r = 12) {
  ctx.save();
  ctx.fillStyle = T.red;
  ctx.strokeStyle = '#6d130c'; ctx.lineWidth = 1.5;
  roundRect(ctx, x, y, w, h, r); ctx.fill(); ctx.stroke();
  ctx.restore();
}

export function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

// Text with a dark outline so it reads over busy painted art.
export function text(ctx, str, x, y, opts = {}) {
  const { f = font('bold', 20), fill = T.ink, align = 'left', base = 'alphabetic', stroke = null, lw = 4 } = opts;
  ctx.save();
  ctx.font = f; ctx.textAlign = align; ctx.textBaseline = base;
  if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.lineJoin = 'round'; ctx.strokeText(str, x, y); }
  ctx.fillStyle = fill;
  ctx.fillText(str, x, y);
  ctx.restore();
}

// Big damage number with a heavy dark outline (reads over red sails + smoke).
export function damageText(ctx, str, x, y, size, fill = T.redBright) {
  text(ctx, str, x, y, { f: font('bold', size), fill, align: 'center', stroke: 'rgba(20,8,4,0.9)', lw: size / 5 });
}

// Fit text to a max width by shrinking the font (never below minSize).
export function fitFont(ctx, str, maxW, startSize, weight = 'bold', minSize = 12) {
  let s = startSize;
  while (s > minSize) {
    ctx.font = font(weight, s);
    if (ctx.measureText(str).width <= maxW) break;
    s -= 2;
  }
  return font(weight, s);
}
