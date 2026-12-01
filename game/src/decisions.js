// decisions.js — the port's PICK 1 OF 3. At Copperlaw the captain chooses
// one of three lots; the choice is the leg's first real decision, and it is
// priced in gold, ballast and heel. Cacao is the pick the screenshots show.

export const PORT_CHOICES = [
  {
    key: '1',
    name: 'CACAO',
    gain: '+12 crates',
    cost: 180,
    costLabel: '−180g',
    line: 'Cheap cacao — load deep, sell far.',
    effect: { cacao: 12, gold: -180 },
  },
  {
    key: '2',
    name: 'POWDER',
    gain: '+8 kegs',
    cost: 140,
    costLabel: '−140g',
    line: 'Dry powder — the guns stay hungry.',
    effect: { powder: 8, gold: -140 },
  },
  {
    key: '3',
    name: 'CREW',
    gain: '+6 hands',
    cost: 200,
    costLabel: '−200g',
    line: 'Six more hands — the guns never sleep.',
    effect: { hands: 6, gold: -200 },
  },
];

/** The choice the screenshots show as picked. */
export const PICKED_CHOICE = PORT_CHOICES[0];

/** Apply a port choice to a voyage state (pure: returns a new state). */
export function applyChoice(voyage, choice) {
  const next = { ...voyage };
  if (choice.effect.cacao) next.cacao += choice.effect.cacao;
  if (choice.effect.powder) next.powder += choice.effect.powder;
  if (choice.effect.hands) next.crewHands += choice.effect.hands;
  next.gold += choice.effect.gold;
  next.picked = choice.key;
  return next;
}
