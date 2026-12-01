// chart.js — the sea chart. A dark teal panel ruled with a faint grid, the
// six ports of the leg plotted on it, and the ship's route inked in gold.
// The small chart rides in the corner of shots 1 and 3; the tally reuses the
// same ports at full size. The chart carries its square (F6) and its number
// in the set (2 of 12), like a chart pulled from a real chart office.

// Port positions in chart-local fractions (x, y in 0..1), from the v57 chart.
export const CHART_PORTS = [
  { name: 'COPPERLAW', x: 0.10, y: 0.62 },
  { name: 'MARROW', x: 0.32, y: 0.30 },
  { name: 'GULLREST', x: 0.48, y: 0.52 },
  { name: 'SALTPIRE', x: 0.72, y: 0.36 },
  { name: 'BLACKTIDE', x: 0.86, y: 0.60 },
  { name: 'WRECKBELL', x: 0.52, y: 0.78 },
];

// The sailed route through the ports, in order.
export const CHART_ROUTE = ['COPPERLAW', 'MARROW', 'GULLREST', 'SALTPIRE', 'BLACKTIDE'];

function portPos(ports, name, x, y, w, h) {
  const p = ports.find((q) => q.name === name);
  return [x + p.x * w, y + p.y * h];
}

/** The faint 4x3 grid inside a chart panel. */
function drawGrid(ctx, x, y, w, h) {
  ctx.save();
  ctx.strokeStyle = 'rgba(233, 220, 180, 0.18)';
  ctx.lineWidth = 1;
  for (let i = 1; i < 4; i++) {
    ctx.beginPath();
    ctx.moveTo(x + (w * i) / 4, y);
    ctx.lineTo(x + (w * i) / 4, y + h);
    ctx.stroke();
  }
  for (let i = 1; i < 3; i++) {
    ctx.beginPath();
    ctx.moveTo(x, y + (h * i) / 3);
    ctx.lineTo(x + w, y + (h * i) / 3);
    ctx.stroke();
  }
  ctx.restore();
}

/** The gold route polyline through the ports, with dots at each port. */
function drawRoute(ctx, x, y, w, h, ports, route, labelSize) {
  ctx.save();
  ctx.strokeStyle = '#e3c766';
  ctx.lineWidth = 2;
  ctx.beginPath();
  route.forEach((name, i) => {
    const [px, py] = portPos(ports, name, x, y, w, h);
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  });
  ctx.stroke();
  for (const p of ports) {
    const px = x + p.x * w;
    const py = y + p.y * h;
    ctx.beginPath();
    ctx.arc(px, py, 4, 0, Math.PI * 2);
    ctx.fillStyle = '#e3c766';
    ctx.fill();
    ctx.fillStyle = '#f6ead0';
    ctx.font = `bold ${labelSize}px Georgia, serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'bottom';
    ctx.fillText(p.name, px, py - 7);
  }
  ctx.restore();
}

/** The YOU marker: a gold ring with a dot, on the current port. The YOU
 *  label sits to the right of the ring so it never covers the port name. */
function drawYou(ctx, x, y, w, h, portName, ports) {
  const [px, py] = portPos(ports, portName, x, y, w, h);
  ctx.save();
  ctx.beginPath();
  ctx.arc(px, py, 11, 0, Math.PI * 2);
  ctx.strokeStyle = '#f6ead0';
  ctx.lineWidth = 2.5;
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(px, py, 4, 0, Math.PI * 2);
  ctx.fillStyle = '#f6ead0';
  ctx.fill();
  ctx.font = 'bold 12px Georgia, serif';
  ctx.fillStyle = '#f6ead0';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText('YOU', px + 15, py);
  ctx.restore();
}

/**
 * The small corner chart (shots 1 and 3): grid, route, YOU on GULLREST,
 * square F6 and the chart's number in the set.
 */
export function drawMiniChart(ctx, x, y, w, h, opts = {}) {
  const ports = opts.ports ?? CHART_PORTS;
  const route = opts.route ?? CHART_ROUTE;
  ctx.save();
  ctx.fillStyle = '#0b2b33';
  ctx.fillRect(x, y, w, h);
  ctx.lineWidth = 2;
  ctx.strokeStyle = '#c9a227';
  ctx.strokeRect(x, y, w, h);
  drawGrid(ctx, x, y, w, h);
  drawRoute(ctx, x, y + 16, w, h - 16, ports, route, 10);
  drawYou(ctx, x, y + 16, w, h - 16, opts.you ?? 'GULLREST', ports);
  ctx.fillStyle = '#e3c766';
  ctx.font = 'bold 13px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'top';
  ctx.fillText(opts.title ?? 'CHART 2 OF 12 · F6', x + 8, y + 5);
  ctx.restore();
}

/** The full-size tally chart (shot 4): the same six ports, larger. */
export function drawTallyChart(ctx, x, y, w, h) {
  ctx.save();
  ctx.fillStyle = '#0b2b33';
  ctx.fillRect(x, y, w, h);
  ctx.lineWidth = 2;
  ctx.strokeStyle = '#c9a227';
  ctx.strokeRect(x, y, w, h);
  drawGrid(ctx, x, y, w, h);
  drawRoute(ctx, x, y + 20, w, h - 20, CHART_PORTS, CHART_ROUTE, 12);
  drawYou(ctx, x, y + 20, w, h - 20, 'GULLREST', CHART_PORTS);
  ctx.fillStyle = '#e3c766';
  ctx.font = 'bold 14px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'top';
  ctx.fillText('CHART — 6 PORTS · F6 · 2 OF 12', x + 10, y + 6);
  ctx.restore();
}
