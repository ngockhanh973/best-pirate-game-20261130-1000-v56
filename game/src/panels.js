// HUD panels: the ship card, the stat card, the storm banner and the
// bottom ballast bar. One job each, drawn from live state, never hard-coded
// per shot — the caller passes the state and the layout picks the numbers.
import { SHIP_NAME, CANON } from './state.js';
import { PALETTE, rr, pill } from './theme.js';

export function shipCard(ctx, state) {
  const x = 12;
  const y = 12;
  const w = 348;
  const h = 132;
  ctx.save();
  rr(ctx, x, y, w, h, 10);
  ctx.fillStyle = PALETTE.cream;
  ctx.fill();
  ctx.lineWidth = 2.5;
  ctx.strokeStyle = PALETTE.ink;
  ctx.stroke();
  ctx.fillStyle = PALETTE.ink;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  ctx.font = 'bold 32px Georgia, serif';
  ctx.fillText(SHIP_NAME, x + 14, y + 40);
  ctx.font = 'bold 24px Georgia, serif';
  ctx.fillText(`GOLD ${state.gold.toLocaleString('en-US')}`, x + 14, y + 72);
  // Hull bar: clear of the "HULL 100%" text (the text ends ~x+143 at 22px;
  // the old bar at x+118 overlapped its "%").
  const bw = 130;
  const bx = x + 155;
  const by = y + 84;
  ctx.fillStyle = '#FFF8E6';
  rr(ctx, bx, by, bw, 18, 4);
  ctx.fill();
  ctx.strokeStyle = PALETTE.ink;
  ctx.lineWidth = 1.5;
  ctx.stroke();
  ctx.fillStyle = state.hull > 50 ? '#2E7D32' : PALETTE.crimson;
  const fillW = Math.max(8, (bw - 4) * (state.hull / 100));
  rr(ctx, bx + 2, by + 2, fillW, 14, 3);
  ctx.fill();
  ctx.fillStyle = PALETTE.ink;
  ctx.font = 'bold 22px Georgia, serif';
  ctx.fillText(`HULL ${state.hull}%`, x + 14, y + 100);
  // Cargo line: measure and shrink until it fits the card (the old 21px
  // "CACAO 12 · POWDER 8 · CREW 24" ran past the card's right edge).
  const cargo = `CACAO ${state.cacao} · POWDER ${state.powder} · CREW ${state.crew}`;
  let cargoSize = 21;
  ctx.font = `bold ${cargoSize}px Georgia, serif`;
  while (cargoSize > 15 && ctx.measureText(cargo).width > w - 28) {
    cargoSize -= 1;
    ctx.font = `bold ${cargoSize}px Georgia, serif`;
  }
  ctx.fillText(cargo, x + 14, y + 126);
  ctx.restore();
  return { x, y, w, h };
}

export function statCard(ctx, state) {
  const x = 920;
  const y = 12;
  const w = 348;
  const h = 132;
  ctx.save();
  rr(ctx, x, y, w, h, 10);
  ctx.fillStyle = PALETTE.cream;
  ctx.fill();
  ctx.lineWidth = 2.5;
  ctx.strokeStyle = PALETTE.ink;
  ctx.stroke();
  ctx.fillStyle = PALETTE.ink;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  ctx.font = 'bold 27px Georgia, serif';
  ctx.fillText(`HEEL ${state.heel}°`, x + 16, y + 38);
  ctx.fillText(`SPEED ${state.speed.toFixed(1)} kn`, x + 16, y + 70);
  ctx.fillText(`WIND ${state.wind} kt`, x + 16, y + 102);
  ctx.font = 'bold 19px Georgia, serif';
  ctx.fillText(`Reload ${state.reload.toFixed(1)}s · Kills ${state.kills} · Ports ${state.ports}/6`, x + 16, y + 128);
  ctx.restore();
  return { x, y, w, h };
}

export function stormBanner(ctx, cx, cy, text, w) {
  return pill(ctx, cx, cy, text, {
    fill: PALETTE.crimson, color: PALETTE.white, stroke: PALETTE.crimsonDeep,
    size: 25, h: 42, padX: 30,
  });
}

export function bottomBar(ctx, state) {
  const y = 756;
  const h = 36;
  const ballastText = `BALLAST ${state.ballast}t / ${CANON.ballastMax}t · HEEL ${state.heel}°`;
  pill(ctx, 156, y + h / 2, 'CHART OF THE SIX PORTS', { size: 19, h });
  pill(ctx, 640, y + h / 2, ballastText, { size: 19, h });
  // Ballast percentage bar.
  const bx = 912;
  const bw = 220;
  ctx.save();
  rr(ctx, bx, y + 4, bw, 28, 4);
  ctx.fillStyle = '#FFF8E6';
  ctx.fill();
  ctx.strokeStyle = PALETTE.ink;
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.fillStyle = PALETTE.crimson;
  rr(ctx, bx + 2, y + 6, Math.max(10, (bw - 4) * (state.ballast / CANON.ballastMax)), 24, 3);
  ctx.fill();
  ctx.font = 'bold 26px Georgia, serif';
  ctx.fillStyle = PALETTE.crimson;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText(`${state.ballastPct}%`, bx + bw + 12, y + h / 2);
  ctx.restore();
  return { x: 12, y, w: 1256, h, text: ballastText };
}
