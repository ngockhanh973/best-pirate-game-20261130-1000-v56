// Storm: slanted rain over the sea and one lightning fork near the second
// sloop. Rain is a thin overlay; it never covers a label or a number.
export function drawRain(ctx, w, h, time, count) {
  ctx.save();
  ctx.strokeStyle = 'rgba(200,220,255,0.35)';
  ctx.lineWidth = 1.5;
  for (let i = 0; i < count; i++) {
    const x = (i * 137 + time * 260) % (w + 80);
    const y = (i * 211 + time * 420) % (h + 40);
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x - 7, y + 22);
    ctx.stroke();
  }
  ctx.restore();
}

export function drawLightning(ctx, x, y, time) {
  const flicker = 0.55 + 0.45 * Math.sin(time * 7);
  ctx.save();
  ctx.strokeStyle = `rgba(255,240,170,${0.85 * flicker})`;
  ctx.lineWidth = 3;
  ctx.shadowColor = '#FFE9A0';
  ctx.shadowBlur = 12;
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.lineTo(x - 12, y + 34);
  ctx.lineTo(x + 6, y + 58);
  ctx.lineTo(x - 10, y + 92);
  ctx.stroke();
  ctx.restore();
}
