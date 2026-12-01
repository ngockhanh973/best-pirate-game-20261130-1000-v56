// TIDEWRAKE v60 — render-battle (shot 3): the climax. DUMP CARGO — heel 20°→9°,
// the shot finds her, −69, boarding choice. v60: named-enemy label, ship panel
// clear of the headline (v59: "POWDER 6 VOLLEYS" cut), damage numbers outlined.
import { T, panel, darkPill, goldPill, redPill, text, font, sans, damageText } from './theme.js';
import { CANON } from './state.js';
import { drawArc, drawMuzzle, arcPoints } from './arc.js';
import * as H from './hud.js';

export const MUZZLE = [367, 507];      // probe contract: arc starts at the painted muzzle
export const TARGET = [1030, 510];     // the Crimson Sloop

export function renderBattle(ctx, S, feel, bg, layout) {
  if (bg) ctx.drawImage(bg, 0, 0, 1280, 800);
  else { ctx.fillStyle = '#1a3a4a'; ctx.fillRect(0, 0, 1280, 800); }

  H.drawBreadth(ctx, S);
  H.drawGoal(ctx, S, 16, 72, 540, 64, 'GOAL ▶ SEA LORD 1/6 MORROW', 'SINK THE SLOOP 1/1', 'PRIZE 1,400 GOLD');
  // v60: ship panel at x=964 — clear of the centred 76px headline.
  H.drawShipPanel(ctx, S, 964, 80, 300, 118);

  // Headline + subhead.
  text(ctx, 'DUMP CARGO', 640, 240, { f: font('bold', 76), fill: T.white, align: 'center', stroke: 'rgba(20,10,4,0.85)', lw: 7 });
  text(ctx, 'HEEL 20° TO 9° — THE SHOT FINDS HER', 640, 274, { f: font('bold', 28), fill: T.goldPale, align: 'center', stroke: 'rgba(20,10,4,0.85)', lw: 6 });

  // BEFORE / AFTER pills (the fail→pass proof).
  redPill(ctx, 490, 296, 300, 32, 16);
  text(ctx, 'BEFORE — HEEL 20° · WIDE', 640, 318, { f: sans('bold', 15), fill: T.white, align: 'center' });
  goldPill(ctx, 470, 334, 340, 32, 16);
  text(ctx, 'AFTER DUMP — HEEL 9° · ON TARGET', 640, 356, { f: sans('bold', 15), fill: T.ink, align: 'center' });

  // Behaviour panel (left) with the fleeing line.
  H.drawBehaviour(ctx, 16, 270, 300, 140, 'ENEMY HULL 42% · FLEEING');

  // v60 NEW — named enemy over her own sails (quick-lark: "SORREL LADY · BRIG ·
  // 271 m · SAILS AFIRE"). Canon: hull 42%, fleeing.
  H.drawEnemyPill(ctx, 'CRIMSON SLOOP · HULL 42% · FLEEING', 900, 330, 360, 38);

  // Dumped crates in the water (the 6 crates that went overboard).
  ctx.save();
  const crates = [[60, 560, -0.3], [110, 600, 0.2], [170, 570, -0.15], [230, 620, 0.35], [290, 580, -0.25], [140, 650, 0.1]];
  for (const [x, y, r] of crates) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(r);
    ctx.fillStyle = '#7a5230'; ctx.fillRect(-14, -14, 28, 28);
    ctx.strokeStyle = '#4a2f18'; ctx.lineWidth = 2; ctx.strokeRect(-14, -14, 28, 28);
    ctx.beginPath(); ctx.moveTo(-14, -14); ctx.lineTo(14, 14); ctx.moveTo(14, -14); ctx.lineTo(-14, 14); ctx.stroke();
    ctx.restore();
  }
  ctx.restore();

  // Arc + live volley.
  drawArc(ctx, MUZZLE, TARGET, S.heel, { balls: 5, ballR: 8 });
  for (const sh of feel.shots) {
    if (sh.t < 0) continue;   // staggered ball, not launched yet
    const pts = arcPoints(MUZZLE, TARGET, 9);
    const idx = Math.min(pts.length - 1, Math.max(0, Math.floor(sh.t * (pts.length - 1))));
    const [x, y] = pts[idx];
    ctx.save();
    ctx.beginPath(); ctx.arc(x, y, 8, 0, Math.PI * 2);
    ctx.fillStyle = '#1c1c1c'; ctx.fill();
    ctx.strokeStyle = T.gold; ctx.lineWidth = 2; ctx.stroke();
    ctx.restore();
  }
  drawMuzzle(ctx, MUZZLE[0], MUZZLE[1], 1 - (feel.muzzleT || 0));

  // Range pill on the arc.
  panel(ctx, 600, 414, 200, 36, 18);
  text(ctx, 'RUM SHOT · 271 m', 700, 438, { f: sans('bold', 16), fill: T.ink, align: 'center' });

  // Damage numbers (v60: heavy dark outline so −69 reads over the red sail).
  damageText(ctx, '−29 ×2', 960, 432, 44);
  damageText(ctx, '−69', 1010, 478, 56);

  H.drawGuns(ctx, S, 390, 612, 560, 56);
  // Boarding choice (3 real options).
  const boardY = 676;
  goldPill(ctx, 380, boardY, 160, 42, 12);
  text(ctx, 'GRAPPLE', 460, boardY + 28, { f: sans('bold', 17), fill: T.ink, align: 'center' });
  text(ctx, '[1]', 460, boardY + 40, { f: sans('bold', 11), fill: T.red, align: 'center' });
  goldPill(ctx, 560, boardY, 160, 42, 12);
  text(ctx, 'FIRE', 640, boardY + 28, { f: sans('bold', 17), fill: T.ink, align: 'center' });
  text(ctx, '[2]', 640, boardY + 40, { f: sans('bold', 11), fill: T.red, align: 'center' });
  goldPill(ctx, 740, boardY, 160, 42, 12);
  text(ctx, 'LET GO', 820, boardY + 28, { f: sans('bold', 17), fill: T.ink, align: 'center' });
  text(ctx, '[3]', 820, boardY + 40, { f: sans('bold', 11), fill: T.red, align: 'center' });

  // Boarded state: red border on the chosen button + layout.boarded (the probe
  // reads it after pressing 1 in battle — the "GRAPPLED" pill).
  if (S.boarded) {
    const bx = S.boarded === 'fire' ? 560 : S.boarded === 'letgo' ? 740 : 380;
    ctx.save();
    ctx.strokeStyle = T.red; ctx.lineWidth = 3;
    ctx.strokeRect(bx + 3, boardY + 3, 154, 36);
    ctx.restore();
    layout.boarded = { x: bx, y: boardY, w: 160, h: 42, choice: S.boarded };
  }

  H.drawControls(ctx, 440, 724, 400);
  const bb = H.drawBottomBar(ctx, S);

  layout.ship = { bow: [367, 507] };
  layout.arc = { muzzle: [367, 507] };
  layout.behaviour = { x: 16, y: 270, w: 300, h: 140 };
  layout.minus69 = { x: 1010, y: 478 };
  layout.shipPanel = { x: 964, y: 80, w: 300, h: 118 };
  layout.board = { x: 380, y: 676, w: 520, h: 42 };
  layout.grapple = { x: 380, y: 676, w: 160, h: 42 };
  layout.fire = { x: 560, y: 676, w: 160, h: 42 };
  layout.letgo = { x: 740, y: 676, w: 160, h: 42 };
  layout.bottomBar = { x: 16, y: 756, w: 1248, h: 32, text: bb.text };
  layout.headline = 'DUMP CARGO';
  layout.enemyPill = { x: 900, y: 330, w: 360, h: 38, text: 'CRIMSON SLOOP · HULL 42% · FLEEING' };
  // No layout.sloop / sloop2 on purpose (probe asserts the painted ships only).
  return layout;
}
