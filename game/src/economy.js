// economy.js — the trade goods of TIDEWRAKE and what each one costs the ship.
// The loop is cargo-as-ballast: every crate you load makes the brig heel
// further, and heel bends the cannon arc. So each good is not just a price,
// it is a sailing penalty and a gun bonus the port cards print as numbers.

export const GOODS = {
  CACAO: {
    key: 'CACAO',
    label: 'CACAO',
    unit: 'crates',
    amount: 12,
    price: 180,
    heelTo: 20,
    speedTo: 7.8,
    goldTo: 1060,
    blurb: 'Cheap cacao — load deep, sell far.',
    lines: ['HEEL 14° → 20°', 'SPEED 9.2 → 7.8 kn', 'GOLD → 1,060'],
  },
  POWDER: {
    key: 'POWDER',
    label: 'POWDER',
    unit: 'kegs',
    amount: 8,
    price: 140,
    heelTo: 17,
    reloadTo: 1.6,
    blurb: 'Dry powder — the guns stay hungry.',
    lines: ['RELOAD 3.6s → 1.6s', 'HEEL 14° → 17°', 'AMMO FOR 8 VOLLEYS'],
  },
  CREW: {
    key: 'CREW',
    label: 'CREW',
    unit: 'hands',
    amount: 6,
    price: 200,
    heelTo: 14,
    reloadTo: 2.6,
    speedTo: 9.8,
    blurb: 'Six more hands — the guns never sleep.',
    lines: ['RELOAD 3.6s → 2.6s', 'SPEED 9.2 → 9.8 kn', 'WAGES +60g A VOYAGE'],
  },
};

// The three port cards, in the order the player picks them (keys 1/2/3).
export const PORT_CARDS = [GOODS.CACAO, GOODS.POWDER, GOODS.CREW];

// Wages: every hand aboard is paid at the tally. 24 hands at 10g a hand.
export const WAGE_PER_HAND = 10;

// Cargo sold at the tally: the 18 crates dumped/sold after the battle.
export const CARGO_SOLD_CRATES = 18;
export const CARGO_SOLD_GOLD = 640;

// The prize for sinking Morrow's CRIMSON SLOOP.
export const PRIZE_GOLD = 1400;

// Gold formatting: 1,240 — the screenshots print it with a thousands comma.
export function gold(n) {
  return n.toLocaleString('en-US');
}
