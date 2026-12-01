// decisions.js — the choices the player makes (the game, not the HUD).
// Two decision screens: the port's three cargo cards (CACAO / POWDER /
// CREW — press 1/2/3) and the battle's board options (GRAPPLE / FIRE /
// LET GO — press 1/2/3). Each is a parchment card with a gold border and
// a key hint. No flat ship, no flat crate: the cards are TEXT and numbers
// (the goods, the price, the effect). The painted backgrounds carry the
// goods visually; the cards carry the decision.

import { PORT_CARDS } from './economy.js';

// One port card: a good, its price, its effect, its key (1/2/3).
// Returns the card's box (the probe reads layout.cards as an array of 3).
export function drawPortCard(ctx, card, x, y, w, h, picked) {
  ctx.save();
  // Parchment card; gold border, thicker + red title when picked.
  ctx.fillStyle = picked ? 'rgba(242, 193, 78, 0.95)' : 'rgba(245, 233, 200, 0.94)';
  ctx.strokeStyle = picked ? '#A63A2E' : '#D9A441';
  ctx.lineWidth = picked ? 4 : 2.5;
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, 14);
  ctx.fill();
  ctx.stroke();
  // Key hint (top-right).
  ctx.fillStyle = '#A63A2E';
  ctx.font = '900 16px Georgia, serif';
  ctx.textAlign = 'right';
  ctx.textBaseline = 'top';
  ctx.fillText(`[${card.key}]`, x + w - 12, y + 10);
  // Good name + amount.
  ctx.fillStyle = '#241608';
  ctx.textAlign = 'left';
  ctx.font = '900 20px Georgia, serif';
  ctx.fillText(card.name, x + 14, y + 12);
  ctx.font = '700 15px Georgia, serif';
  ctx.fillStyle = '#5A3A22';
  ctx.fillText(card.amount, x + 14, y + 42);
  // Price + effect.
  ctx.font = '900 17px Georgia, serif';
  ctx.fillStyle = '#A63A2E';
  ctx.fillText(card.price, x + 14, y + 68);
  ctx.font = '700 14px Georgia, serif';
  ctx.fillStyle = '#241608';
  ctx.fillText(card.effect, x + 14, y + 94);
  if (picked) {
    ctx.fillStyle = '#A63A2E';
    ctx.font = '900 15px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText('✓ PICKED', x + w / 2, y + h - 24);
  }
  ctx.restore();
  return { x, y, w, h, name: card.name, key: card.key, picked: !!picked };
}

// The three port cards, in a row. A card is a good: label, amount (a
// number) + unit, price (a number) in gold, and a blurb. The key hint is
// the card's position (1/2/3); `picked` is the good's key ('CACAO' /
// 'POWDER' / 'CREW') or null. Returns the array of 3 boxes.
export function drawPortCards(ctx, state, x, y, w, h) {
  const cw = (w - 32) / 3;
  return PORT_CARDS.map((card, i) => {
    const picked = state.picked === card.key;
    return drawPortCard(
      ctx,
      {
        key: String(i + 1),
        name: card.label,
        amount: `+${card.amount} ${card.unit}`,
        price: `−${card.price}g`,
        effect: card.blurb,
      },
      x + i * (cw + 16),
      y,
      cw,
      h,
      picked,
    );
  });
}

// One battle board button: GRAPPLE / FIRE / LET GO (keys 1/2/3).
// Parchment button; the active one (boarded) is gold.
export function drawBoardButton(ctx, label, key, x, y, w, h, active) {
  ctx.save();
  ctx.fillStyle = active ? 'rgba(242, 193, 78, 0.97)' : 'rgba(245, 233, 200, 0.94)';
  ctx.strokeStyle = active ? '#A63A2E' : '#D9A441';
  ctx.lineWidth = active ? 4 : 2.5;
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, 12);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#241608';
  ctx.font = '900 18px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(label, x + w / 2, y + h / 2 - 8);
  ctx.fillStyle = '#A63A2E';
  ctx.font = '700 13px Georgia, serif';
  ctx.fillText(`[${key}]`, x + w / 2, y + h / 2 + 12);
  ctx.restore();
  return { x, y, w, h, label, key, active: !!active };
}

// The three battle board buttons, in a row. `boarded` is 'grapple' /
// 'fire' / 'letgo' or null. Returns { board, grapple, fire, letgo }.
export function drawBoardButtons(ctx, state, x, y, w, h) {
  const bw = (w - 32) / 3;
  const grapple = drawBoardButton(ctx, 'GRAPPLE', '1', x, y, bw, h, state.boarded === 'grapple');
  const fire = drawBoardButton(ctx, 'FIRE', '2', x + bw + 16, y, bw, h, state.boarded === 'fire');
  const letgo = drawBoardButton(ctx, 'LET GO', '3', x + 2 * (bw + 16), y, bw, h, state.boarded === 'letgo');
  return {
    board: { x, y, w, h },
    grapple,
    fire,
    letgo,
  };
}
