// sea.js — the water and sky the painted backgrounds sit on.
// The backgrounds are paintings; this file is the sea beneath them. It does
// two jobs: (1) a sunset-to-teal gradient that fills the canvas first, so the
// small gaps left by the background's fit (the top strip, the bottom strip)
// read as sky and sea instead of black bars; (2) foreground waves and sun
// glitter drawn OVER the painting, which give the frame its depth (the third
// layer: sky, ship, foreground water).

// The gradient: amber sunset at the top, a hazy horizon band, deep teal sea.
// It matches the painted palette, so where the painting ends the gradient
// continues it instead of cutting it.
export function paintSkySea(ctx, w, h) {
  const g = ctx.createLinearGradient(0, 0, 0, h);
  g.addColorStop(0.0, '#E8912D');
  g.addColorStop(0.32, '#C97A2E');
  g.addColorStop(0.44, '#8A5A34');
  g.addColorStop(0.52, '#0E4A52');
  g.addColorStop(1.0, '#082E36');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);
}

// Foreground wave arcs: thin white crescents along the bottom of the frame.
// They are the nearest layer (in front of the painted sea), so the picture
// gains depth instead of ending flat at the bottom edge.
export function drawWaves(ctx, timeMs, width, height, count = 7) {
  ctx.save();
  ctx.strokeStyle = 'rgba(240, 248, 250, 0.5)';
  ctx.lineWidth = 2;
  const t = timeMs / 1000;
  for (let i = 0; i < count; i++) {
    const y = height - 26 - i * 16 - Math.sin(t * 0.9 + i * 1.7) * 4;
    const x = ((i * 197 + 60) % (width - 220)) + 40;
    const w = 90 + ((i * 53) % 90);
    ctx.beginPath();
    ctx.arc(x + w / 2, y + 14, w / 2, Math.PI * 1.15, Math.PI * 1.85);
    ctx.stroke();
  }
  ctx.restore();
}

// Sun glitter: a widening band of short golden dashes on the water under the
// sun. The painted sun sits near (640, 300); the glitter runs from it down
// to the bottom edge, so the light has a path across the sea.
export function drawGlitter(ctx, sunX, sunTopY, width, height, timeMs) {
  ctx.save();
  const t = timeMs / 1000;
  for (let row = 0; row < 9; row++) {
    const y = sunTopY + 40 + row * ((height - sunTopY - 40) / 9);
    const half = 26 + row * 16;
    const n = 3 + row;
    for (let i = 0; i < n; i++) {
      const fx = (i + 0.5) / n - 0.5;
      const x = sunX + fx * half * 2 + Math.sin(t * 1.3 + row * 2.1 + i) * 6;
      const len = 14 + ((row * 7 + i * 11) % 26);
      const alpha = 0.22 + 0.28 * Math.abs(Math.sin(t * 0.8 + row + i * 1.3));
      ctx.strokeStyle = `rgba(255, 210, 122, ${alpha.toFixed(2)})`;
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(x - len / 2, y);
      ctx.lineTo(x + len / 2, y);
      ctx.stroke();
    }
  }
  ctx.restore();
}
