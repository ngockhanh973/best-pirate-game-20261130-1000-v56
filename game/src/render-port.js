// TIDEWRAKE v61 — shot 2: port. The decision shot.
// PICK 1 OF 3: three big cards with real tradeoffs (cacao slows and heels
// you, powder quickens the guns, crew quickens them less and speeds you),
// the officers who sail her, tavern talk naming the next prize, and the
// wind call — READ 2/3 — sitting in the gap between goal and ship card.
// The subtitle names the port by its number in words, so it can never be
// misread against the "PORTS 1/6 visited" strip above it.
import { W, H, panel, darkPanel, txt, headline, goldline, INK, CREAM, GOLD, RED, NAVY } from './theme.js';
import { drawTopStrip, drawGoal, drawShipPanel, drawFooter } from './hud.js';
import { PORT_CARDS, OFFICERS } from './state.js';

function drawCard(ctx, s, card, x, y, w, h, key) {
  const picked = s.picked === card.key;
  panel(ctx, x, y, w, h, {
    r: 12,
    border: picked ? RED : '#6b4f2a',
    lw: picked ? 4 : 2,
    fill: picked ? '#fdf3d8' : '#f7ead0',
  });
  txt(ctx, `[${key}]`, x + w - 16, y + 34, 16, RED, '"Trebuchet MS", Verdana, sans-serif', 'right', 'bold');
  txt(ctx, card.title, x + 18, y + 46, 30, INK, 'Georgia, "Times New Roman", serif', 'left', 'bold');
  txt(ctx, card.gain, x + 18, y + 84, 22, INK, '"Trebuchet MS", Verdana, sans-serif', 'left', 'bold');
  txt(ctx, card.cost, x + 18, y + 114, 22, RED, '"Trebuchet MS", Verdana, sans-serif', 'left', 'bold');
  const parts = card.effect.split(' · ');
  txt(ctx, parts[0], x + 18, y + 150, 16, INK, '"Trebuchet MS", Verdana, sans-serif', 'left', 'bold');
  if (parts[1]) txt(ctx, parts[1], x + 18, y + 174, 16, INK, '"Trebuchet MS", Verdana, sans-serif', 'left', 'bold');
  ctx.save();
  ctx.font = 'italic 15px Georgia, "Times New Roman", serif';
  ctx.fillStyle = '#5a4632';
  ctx.textAlign = 'left';
  ctx.fillText(card.flavour, x + 18, y + 208);
  ctx.restore();
  if (picked) txt(ctx, '✓ PICKED', x + w / 2, y + h - 22, 20, RED, '"Trebuchet MS", Verdana, sans-serif', 'center', 'bold');
  return { x, y, w, h, key: card.key };
}

function drawOfficer(ctx, o, x, y) {
  ctx.beginPath();
  ctx.arc(x + 22, y + 22, 20, 0, Math.PI * 2);
  ctx.fillStyle = o.tint;
  ctx.fill();
  ctx.lineWidth = 2;
  ctx.strokeStyle = '#fdf6e3';
  ctx.stroke();
  // A face: two eyes and a smile, so the officer is a person, not a dot.
  ctx.fillStyle = '#fdf6e3';
  ctx.beginPath();
  ctx.arc(x + 15, y + 18, 2.5, 0, Math.PI * 2);
  ctx.arc(x + 29, y + 18, 2.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(x + 22, y + 26, 6, 0.15 * Math.PI, 0.85 * Math.PI);
  ctx.strokeStyle = '#fdf6e3';
  ctx.lineWidth = 2;
  ctx.stroke();
  txt(ctx, o.name, x + 52, y + 20, 16, INK, '"Trebuchet MS", Verdana, sans-serif', 'left', 'bold');
  txt(ctx, o.role, x + 52, y + 42, 15, INK);
}

export function renderPort(ctx, game) {
  const { state: s, assets } = game;
  ctx.drawImage(assets.port, 0, 0, W, H);
  const layout = {};
  layout.topStrip = drawTopStrip(ctx, s);
  layout.goal = drawGoal(ctx, s, 16, 76, 480);
  layout.shipPanel = drawShipPanel(ctx, s, 784, 76, 480);

  // The wind call, in the gap between the two top panels.
  darkPanel(ctx, 516, 96, 248, 48, { r: 10 });
  txt(ctx, 'READ THE WIND 2/3', 640, 116, 16, CREAM, '"Trebuchet MS", Verdana, sans-serif', 'center', 'bold');
  txt(ctx, 'VEERS → W 18 IN 18 h · CALLED', 640, 138, 14, GOLD, '"Trebuchet MS", Verdana, sans-serif', 'center', 'bold');
  layout.readPill = { x: 516, y: 96, w: 248, h: 48 };

  headline(ctx, 'COPPERLAW REACH', 640, 268, 80);
  layout.headline = { text: 'COPPERLAW REACH', x: 320, y: 202, w: 640, h: 80, px: 80 };
  goldline(ctx, 'COPPERLAW · 2ND OF 6 PORTS · STOCK POWDER BEFORE YOU SAIL', 640, 302, 26);

  layout.cards = PORT_CARDS.map((card, i) => drawCard(ctx, s, card, 170 + i * 320, 320, 300, 260, i + 1));

  darkPanel(ctx, 190, 600, 900, 40, { r: 20 });
  txt(ctx, "TAVERN TALK — 'THE CRIMSON SLOOP ANCHORS AT SALTPIRE' · 'MORROW PAYS 2,200 GOLD FOR HER FLAG'", 640, 626, 16, CREAM, '"Trebuchet MS", Verdana, sans-serif', 'center', 'bold');
  layout.tavern = { x: 190, y: 600, w: 900, h: 40 };

  panel(ctx, 170, 656, 560, 74, { r: 10 });
  txt(ctx, 'OFFICERS', 186, 678, 15, RED, '"Trebuchet MS", Verdana, sans-serif', 'left', 'bold');
  OFFICERS.forEach((o, i) => drawOfficer(ctx, o, 186 + i * 186, 680));
  layout.officers = { x: 170, y: 656, w: 560, h: 74 };

  darkPanel(ctx, 770, 656, 180, 74, { r: 12, fill: '#8a6d2b', border: GOLD });
  txt(ctx, 'SAIL ON →', 860, 690, 22, CREAM, '"Trebuchet MS", Verdana, sans-serif', 'center', 'bold');
  txt(ctx, '[Enter]', 860, 716, 16, GOLD, '"Trebuchet MS", Verdana, sans-serif', 'center', 'bold');
  layout.sailOn = { x: 770, y: 656, w: 180, h: 74 };

  panel(ctx, 980, 648, 220, 48, { r: 10 });
  txt(ctx, '2ND SLOOP', 1090, 668, 16, INK, '"Trebuchet MS", Verdana, sans-serif', 'center', 'bold');
  txt(ctx, '3.4 nm · HOLDS FIRE', 1090, 690, 14, INK, '"Trebuchet MS", Verdana, sans-serif', 'center');
  layout.sloop2 = { x: 980, y: 648, w: 220, h: 48 };
  panel(ctx, 980, 702, 220, 48, { r: 10 });
  txt(ctx, 'CRIMSON SLOOP', 1090, 722, 16, RED, '"Trebuchet MS", Verdana, sans-serif', 'center', 'bold');
  txt(ctx, 'AT ANCHOR · HULL 100%', 1090, 744, 14, INK, '"Trebuchet MS", Verdana, sans-serif', 'center');
  layout.sloop = { x: 980, y: 702, w: 220, h: 48 };

  layout.bottomBar = drawFooter(ctx, s);
  layout.bottomBar.text = `BALLAST ${s.ballast}t · HEEL ${s.heel}° · WIND ${s.wind} · GOLD ${s.gold.toLocaleString('en-US')} · HULL ${s.hull}%`;
  layout.camera = { x: 640, y: 400 };
  game.layout = layout;
}
