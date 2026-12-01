// TIDEWRAKE v60 — hud: every shared HUD panel (breadth, goal, behaviour, wind,
// guns, bottom bar, controls, ship panel, enemy pill). Renderers place them;
// this file only draws them. v60: breadth numbers bigger + bolder (read at
// 300px), guns pill carries a HOLD & POWDER header, enemy pill is new.
import { T, panel, darkPill, goldPill, text, font, sans } from './theme.js';
import { CANON } from './state.js';

// Top breadth bar, 2 rows. v60: numbers bold gold, 17px (was smaller) so the
// breadth reads at 300px like INKWAKE's grid.
export function drawBreadth(ctx, s, x = 16, y = 8, w = 1248, h = 56) {
  panel(ctx, x, y, w, h, 12);
  const row1 = `LEG ${s.leg} · PORTS ${s.ports}/6 · QUESTS ${s.questsDone}/9 · SEA LORDS ${s.seaLordsDone}/6`;
  const row2 = `ISLES ${s.islesDone}/12 · CAPTAINS ${s.captainsDone}/18 · PRIZES ${s.prizes} · KILLS ${s.kills}`;
  text(ctx, row1, x + w / 2, y + 22, { f: sans('bold', 17), fill: T.ink, align: 'center' });
  text(ctx, row2, x + w / 2, y + 44, { f: sans('bold', 17), fill: T.ink, align: 'center' });
  return { x, y, w, h };
}

// Goal chain: title + progress bar + NOW + NEXT. Panel is placed by the caller.
export function drawGoal(ctx, s, x, y, w, h, title, now, next) {
  panel(ctx, x, y, w, h, 12);
  text(ctx, title, x + 14, y + 24, { f: sans('bold', 17), fill: T.ink, align: 'left' });
  // Progress bar (top-right of the panel).
  const bw = 92, bx = x + w - bw - 14, by = y + 12;
  ctx.save();
  ctx.fillStyle = '#c9b183'; ctx.fillRect(bx, by, bw, 10);
  ctx.fillStyle = T.goldDeep; ctx.fillRect(bx, by, bw * (s.questsDone / 9), 10);
  ctx.strokeStyle = T.panelBorder; ctx.lineWidth = 1; ctx.strokeRect(bx, by, bw, 10);
  ctx.restore();
  text(ctx, `NOW: ${now} · NEXT: ${next}`, x + 14, y + 48, { f: sans('bold', 14), fill: T.inkSoft, align: 'left' });
  return { x, y, w, h };
}

// Enemy behaviour panel (top-right on sail/battle).
export function drawBehaviour(ctx, x, y, w, h, extraLine = null) {
  panel(ctx, x, y, w, h, 12);
  const lines = ['ENEMY BEHAVIOUR', ...CANON.behaviour];
  if (extraLine) lines.push(extraLine);
  lines.forEach((ln, i) => {
    const isTitle = i === 0;
    const isExtra = extraLine && i === lines.length - 1;
    text(ctx, ln, x + 14, y + 24 + i * 22, {
      f: sans('bold', isTitle ? 15 : 14),
      fill: isTitle ? T.red : isExtra ? T.red : T.ink,
      align: 'left',
    });
  });
  return { x, y, w, h };
}

// Wind panel + compass rose (bottom-left).
export function drawWind(ctx, s, x, y, w = 232, h = 92) {
  // Compass rose (circle, left of the panel).
  const cx = x + 52, cy = y + h / 2 + 8, r = 46;
  ctx.save();
  ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.fillStyle = T.navy; ctx.fill();
  ctx.strokeStyle = T.gold; ctx.lineWidth = 3; ctx.stroke();
  ctx.fillStyle = T.white;
  ctx.font = font('bold', 13);
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('N', cx, cy - r + 12); ctx.fillText('S', cx, cy + r - 12);
  ctx.fillText('W', cx - r + 12, cy); ctx.fillText('E', cx + r - 12, cy);
  // Needle (points NW for NW 14, W for W 18).
  const ang = s.wind.startsWith('W 18') ? Math.PI : -Math.PI / 4;
  ctx.strokeStyle = T.redBright; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + Math.cos(ang) * 30, cy + Math.sin(ang) * 30); ctx.stroke();
  ctx.beginPath(); ctx.arc(cx, cy, 5, 0, Math.PI * 2); ctx.fillStyle = T.gold; ctx.fill();
  ctx.restore();
  // Panel text (right of the rose).
  panel(ctx, x + 108, y, w, h, 12);
  text(ctx, `WIND ${s.wind}`, x + 122, y + 24, { f: sans('bold', 17), fill: T.ink, align: 'left' });
  text(ctx, `BEAM REACH · ${s.speed} kn`, x + 122, y + 48, { f: sans('bold', 14), fill: T.ink, align: 'left' });
  text(ctx, 'VEERS IN 18 h', x + 122, y + 70, { f: sans('bold', 14), fill: T.ink, align: 'left' });
  // Storm pill under the rose.
  darkPill(ctx, x, y + h + 8, 210, 30, 15);
  text(ctx, 'STORM NE · GUSTS 26 KT', x + 105, y + h + 28, { f: sans('bold', 13), fill: T.goldPale, align: 'center' });
  return { x, y, w: w + 108, h };
}

// Guns + ammo pill (bottom-centre). v60: HOLD & POWDER header, ammo counts big.
export function drawGuns(ctx, s, x, y, w, h) {
  panel(ctx, x, y, w, h, 12);
  text(ctx, `5 BALLS / VOLLEY · RELOAD ${s.reload}s · POWDER FOR ${s.powder} VOLLEYS`, x + w / 2, y + 24, { f: sans('bold', 15), fill: T.ink, align: 'center' });
  const ammo = `HOLD & POWDER — ROUND ${CANON.ammo[0].n} · RUM ${CANON.ammo[1].n} · CHAIN ${CANON.ammo[2].n} · CREW ${s.crew}`;
  text(ctx, ammo, x + w / 2, y + 48, { f: sans('bold', 14), fill: T.inkSoft, align: 'center' });
  return { x, y, w, h };
}

// Bottom bar: ballast / heel / wind / gold / hull.
export function drawBottomBar(ctx, s, x = 16, y = 756, w = 1248, h = 32) {
  panel(ctx, x, y, w, h, 10);
  const t = `BALLAST ${s.ballast}t · HEEL ${s.heel}° · WIND ${s.wind} · GOLD ${s.gold.toLocaleString('en-US')} · HULL ${s.hull}%`;
  text(ctx, t, x + w / 2, y + 22, { f: sans('bold', 15), fill: T.ink, align: 'center' });
  return { x, y, w, h, text: t };
}

// Controls pill (dark, above the bottom bar).
export function drawControls(ctx, x, y, w = 400) {
  darkPill(ctx, x, y, w, 28, 14);
  text(ctx, 'WASD HELM · SPACE FIRE · C DUMP · 1/2/3 BOARD', x + w / 2, y + 19, { f: sans('bold', 13), fill: T.white, align: 'center' });
  return { x, y, w, h: 28 };
}

// Ship panel (LANTERNDUSK). The caller passes y so it clears the headline
// (v60 fix: panel sits BELOW the headline on port + battle, no overlap).
export function drawShipPanel(ctx, s, x, y, w = 300, h = 118) {
  panel(ctx, x, y, w, h, 12);
  text(ctx, 'LANTERNDUSK', x + 14, y + 24, { f: sans('bold', 16), fill: T.red, align: 'left' });
  text(ctx, `HULL ${s.hull}%`, x + 14, y + 48, { f: sans('bold', 15), fill: T.ink, align: 'left' });
  text(ctx, `CACAO ${s.cacao}`, x + 14, y + 70, { f: sans('bold', 15), fill: T.ink, align: 'left' });
  text(ctx, `POWDER ${s.powder} VOLLEYS`, x + 14, y + 92, { f: sans('bold', 15), fill: T.ink, align: 'left' });
  text(ctx, `SPEED ${s.speed} kt`, x + 14, y + 112, { f: sans('bold', 15), fill: T.ink, align: 'left' });
  return { x, y, w, h };
}

// v60 NEW — named-enemy pill. Dark navy + gold border, names the ship the
// arc is aimed at (INKWAKE: "SAIL HO! BRAN MOLLOCK"; quick-lark: "IRONHOOK
// MALLORY"). Canon: the enemy IS the Crimson Sloop, range 2.1 nm (shot 1),
// hull 42% + fleeing (shot 3). Never invented.
export function drawEnemyPill(ctx, str, x, y, w = 340, h = 38) {
  darkPill(ctx, x, y, w, h, 12);
  text(ctx, str, x + w / 2, y + 25, { f: sans('bold', 15), fill: T.goldPale, align: 'center' });
  return { x, y, w, h };
}
