// TIDEWRAKE v61 — the wind, and READ THE WIND.
// The wind is a decision, not a number: the player reads it three times
// across the leg, calls the veer before it happens, and the shot bends by
// half the heel. The HUD shows the read count and what each read said.
import { txt, INK, GOLD, RED, NAVY, CREAM } from './theme.js';

// How far the shot bends, in degrees: half the heel, rounded.
export function shotBend(heel) {
  return Math.round(heel / 2);
}

// The wind at each phase. It veers NW 14 -> W 18 between port and battle,
// exactly as read 2 called it.
export function windFor(phase) {
  if (phase === 'battle' || phase === 'tally') {
    return { label: 'W 18', dir: 'W', kt: 18, reach: 'CLOSE HAUL', speed: 8.4, veersIn: null };
  }
  return { label: 'NW 14', dir: 'NW', kt: 14, reach: 'BEAM REACH', speed: 9.2, veersIn: 18 };
}

// One line per read, shown on the HUD. Read 2 is the call; read 3 is the payoff.
export function readLine(phase, windReads) {
  if (phase === 'sail') return 'READ 1/3 — NW 14 · BEAM REACH · BENDS 7°';
  if (phase === 'port') return 'READ 2/3 — VEERS → W 18 IN 18 h · CALLED';
  if (phase === 'battle') return 'READ 3/3 ✓ — W 18 AS CALLED · BENDS 5°';
  return 'READ 3/3 — ALL CALLS RIGHT';
}

// The wind panel: compass rose + current wind + the latest read.
// Drawn bottom-left in sail and battle; the port shot shows the call line
// under the goal instead.
export function drawWindPanel(ctx, s, x, y, w, h) {
  const wind = windFor(s.phase);
  ctx.save();
  ctx.fillStyle = CREAM;
  ctx.strokeStyle = '#6b4f2a';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, 12);
  ctx.fill();
  ctx.stroke();
  // Compass rose.
  const cx = x + 52;
  const cy = y + h / 2;
  ctx.beginPath();
  ctx.arc(cx, cy, 38, 0, Math.PI * 2);
  ctx.fillStyle = NAVY;
  ctx.fill();
  ctx.lineWidth = 2;
  ctx.strokeStyle = GOLD;
  ctx.stroke();
  txt(ctx, 'N', cx, cy - 26, 13, CREAM, '"Trebuchet MS", Verdana, sans-serif', 'center', 'bold');
  txt(ctx, 'S', cx, cy + 38, 13, CREAM, '"Trebuchet MS", Verdana, sans-serif', 'center', 'bold');
  txt(ctx, 'W', cx - 30, cy + 5, 13, CREAM, '"Trebuchet MS", Verdana, sans-serif', 'center', 'bold');
  txt(ctx, 'E', cx + 30, cy + 5, 13, CREAM, '"Trebuchet MS", Verdana, sans-serif', 'center', 'bold');
  // Needle points at the wind's coming-from direction.
  const ang = wind.dir === 'NW' ? (-Math.PI * 3) / 4 : Math.PI;
  ctx.strokeStyle = '#e8b64c';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(cx, cy);
  ctx.lineTo(cx + Math.cos(ang) * 26, cy + Math.sin(ang) * 26);
  ctx.stroke();
  ctx.fillStyle = '#c0392b';
  ctx.beginPath();
  ctx.arc(cx, cy, 5, 0, Math.PI * 2);
  ctx.fill();
  // Wind text.
  const tx = x + 104;
  txt(ctx, `WIND ${wind.label}`, tx, y + 30, 21, INK, '"Trebuchet MS", Verdana, sans-serif', 'left', 'bold');
  txt(ctx, `${wind.reach} · ${wind.speed.toFixed(1)} kn`, tx, y + 56, 16, INK);
  if (wind.veersIn) txt(ctx, `VEERS IN ${wind.veersIn} h`, tx, y + 80, 16, INK);
  else txt(ctx, 'VEERED AS CALLED', tx, y + 80, 16, RED, '"Trebuchet MS", Verdana, sans-serif', 'left', 'bold');
  txt(ctx, readLine(s.phase, s.windReads), x + 12, y + h - 12, 15, RED, '"Trebuchet MS", Verdana, sans-serif', 'left', 'bold');
  ctx.restore();
  return { x, y, w, h };
}
