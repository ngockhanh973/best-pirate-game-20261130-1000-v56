// portrait.js — the officers' faces (people have names AND faces).
// A portrait is a circle: skin, a hat, eyes, and one mark each — Ilsa's
// round glasses and captain's cap, Maren's brown cap and beard, Tarek's
// dark cap and moustache. They are small (the strip is 40px a face), so each
// face is three shapes and a colour, never a smudge.

function faceBase(ctx, cx, cy, r, skin) {
  ctx.fillStyle = skin;
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.fill();
}

function eyes(ctx, cx, cy, r) {
  ctx.fillStyle = '#241608';
  ctx.beginPath();
  ctx.arc(cx - r * 0.36, cy - r * 0.1, r * 0.11, 0, Math.PI * 2);
  ctx.arc(cx + r * 0.36, cy - r * 0.1, r * 0.11, 0, Math.PI * 2);
  ctx.fill();
}

// Ilsa Karrow, Captain: white captain's cap with a gold band, round glasses.
export function drawIlsa(ctx, cx, cy, r) {
  faceBase(ctx, cx, cy, r, '#E8B98A');
  // Captain's cap.
  ctx.fillStyle = '#F5F0E6';
  ctx.beginPath();
  ctx.arc(cx, cy - r * 0.42, r * 0.95, Math.PI, 0);
  ctx.fill();
  ctx.fillRect(cx - r * 0.95, cy - r * 0.5, r * 1.9, r * 0.22);
  ctx.fillStyle = '#D9A441';
  ctx.fillRect(cx - r * 0.95, cy - r * 0.32, r * 1.9, r * 0.12);
  eyes(ctx, cx, cy, r);
  // Round glasses.
  ctx.strokeStyle = '#2B2118';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.arc(cx - r * 0.36, cy - r * 0.1, r * 0.22, 0, Math.PI * 2);
  ctx.arc(cx + r * 0.36, cy - r * 0.1, r * 0.22, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(cx - r * 0.14, cy - r * 0.1);
  ctx.lineTo(cx + r * 0.14, cy - r * 0.1);
  ctx.stroke();
  // Smile + blue collar.
  ctx.strokeStyle = '#7A4A2A';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(cx, cy + r * 0.28, r * 0.3, 0.15 * Math.PI, 0.85 * Math.PI);
  ctx.stroke();
  ctx.fillStyle = '#2E4A6B';
  ctx.beginPath();
  ctx.moveTo(cx - r * 0.7, cy + r * 0.95);
  ctx.lineTo(cx, cy + r * 0.45);
  ctx.lineTo(cx + r * 0.7, cy + r * 0.95);
  ctx.closePath();
  ctx.fill();
}

// Maren Voss, Sailing Master: brown cap, full beard.
export function drawMaren(ctx, cx, cy, r) {
  faceBase(ctx, cx, cy, r, '#D9A06A');
  ctx.fillStyle = '#6B4A2F';
  ctx.beginPath();
  ctx.arc(cx, cy - r * 0.4, r * 0.92, Math.PI, 0);
  ctx.fill();
  ctx.fillRect(cx - r * 0.92, cy - r * 0.48, r * 1.84, r * 0.2);
  eyes(ctx, cx, cy, r);
  ctx.fillStyle = '#5A3A22';
  ctx.beginPath();
  ctx.moveTo(cx - r * 0.7, cy + r * 0.25);
  ctx.quadraticCurveTo(cx, cy + r * 1.05, cx + r * 0.7, cy + r * 0.25);
  ctx.quadraticCurveTo(cx + r * 0.4, cy + r * 0.55, cx, cy + r * 0.55);
  ctx.quadraticCurveTo(cx - r * 0.4, cy + r * 0.55, cx - r * 0.7, cy + r * 0.25);
  ctx.fill();
}

// Tarek Orlov, Master Gunner: dark cap, moustache, powder smudge on cheek.
export function drawTarek(ctx, cx, cy, r) {
  faceBase(ctx, cx, cy, r, '#C98F5F');
  ctx.fillStyle = '#2B2118';
  ctx.beginPath();
  ctx.arc(cx, cy - r * 0.42, r * 0.92, Math.PI, 0);
  ctx.fill();
  ctx.fillRect(cx - r * 0.92, cy - r * 0.5, r * 1.84, r * 0.2);
  eyes(ctx, cx, cy, r);
  ctx.fillStyle = '#2B2118';
  ctx.beginPath();
  ctx.ellipse(cx, cy + r * 0.32, r * 0.42, r * 0.14, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = 'rgba(20, 12, 4, 0.5)';
  ctx.beginPath();
  ctx.arc(cx + r * 0.55, cy + r * 0.1, r * 0.12, 0, Math.PI * 2);
  ctx.fill();
}

// Draw an officer's portrait by face key ('ilsa' | 'maren' | 'tarek').
export function drawPortrait(ctx, face, cx, cy, r) {
  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.clip();
  if (face === 'maren') drawMaren(ctx, cx, cy, r);
  else if (face === 'tarek') drawTarek(ctx, cx, cy, r);
  else drawIlsa(ctx, cx, cy, r);
  ctx.restore();
  // Gold rim.
  ctx.save();
  ctx.lineWidth = 3;
  ctx.strokeStyle = '#D9A441';
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();
}
