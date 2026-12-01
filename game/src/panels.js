// HUD panels: the ship card, the stat card, the storm banner and the
// bottom ballast bar. One job each, drawn from live state, never hard-coded
// per shot — the caller passes the state and the layout picks the numbers.
import { SHIP_NAME, CANON, PORTS, ISLES, QUESTS, SEA_LORDS } from './state.js';
import { CHASE_ENTER_NM, ATTACK_NM, FLEE_HULL } from './ai.js';
import { PALETTE, rr, pill } from './theme.js';

// Enemy behaviour panel: the crimson sloop's TRUE FSM rules from ai.js
// (never invented, no KNOWS line — there is no adaptive AI). Closes
// inside CHASE_ENTER_NM, attacks inside ATTACK_NM, flees below
// FLEE_HULL. Dark navy, gold title, cream lines. Fixed 230x95.
export function enemyBehaviourPanel(ctx, x, y) {
  const w = 230;
  const h = 95;
  ctx.save();
  rr(ctx, x, y, w, h, 10);
  ctx.fillStyle = '#0E1A2E';
  ctx.fill();
  ctx.lineWidth = 2;
  ctx.strokeStyle = PALETTE.gold;
  ctx.stroke();
  ctx.fillStyle = PALETTE.gold;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  ctx.font = 'bold 14px Georgia, serif';
  ctx.fillText('CRIMSON SLOOP — WHAT SHE DOES', x + 12, y + 22);
  ctx.fillStyle = PALETTE.cream;
  ctx.font = 'bold 15px Georgia, serif';
  ctx.fillText(`CLOSES INSIDE ${CHASE_ENTER_NM.toFixed(1)} NM`, x + 12, y + 46);
  ctx.fillText(`ATTACKS INSIDE ${ATTACK_NM.toFixed(1)} NM`, x + 12, y + 68);
  ctx.fillText(`FLEES BELOW ${FLEE_HULL}% HULL`, x + 12, y + 90);
  ctx.restore();
  return { x, y, w, h };
}

export function shipCard(ctx, state) {
  const x = 12;
  const y = 42;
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
  const y = 42;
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

// Thin top breadth bar (v56): one line of REAL breadth numbers across
// the very top — LEG 2 · PORTS x/6 · QUESTS x/9 · SEA LORDS x/6 ·
// PRIZES 1 · KILLS 1 — progress where the code tracks it (ports from
// state, quests + sea lords from the code's own tables), totals only
// where progress is not tracked. Dark navy, cream text, y 0–26 with a
// gold rule under it. Renderers call it first, then shift their top
// content down ~30px so nothing overlaps. KILLS/PRIZES are the LEG 2
// voyage totals (CANON.killsBattle and the defeated sea lords), so the
// line is identical in all 4 shots except PORTS (state.ports per shot).
export function breadthBar(ctx, state) {
  const h = 26;
  ctx.save();
  ctx.fillStyle = '#0E1A2E';
  ctx.fillRect(0, 0, 1280, h);
  ctx.fillStyle = PALETTE.gold;
  ctx.fillRect(0, h, 1280, 2);
  const questsDone = QUESTS.filter((q) => q.done).length;
  const lordsDefeated = SEA_LORDS.filter((l) => l.defeated).length;
  const text = `LEG 2 · PORTS ${state.ports}/${PORTS.length} · QUESTS ${questsDone}/${QUESTS.length} · SEA LORDS ${lordsDefeated}/${SEA_LORDS.length} · PRIZES ${lordsDefeated} · KILLS ${CANON.killsBattle}`;
  ctx.font = 'bold 17px Georgia, serif';
  ctx.fillStyle = PALETTE.cream;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, 640, h / 2 + 1);
  ctx.restore();
  return { x: 0, y: 0, w: 1280, h, text };
}
