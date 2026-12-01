// ledger.js — the leg's ledger. Five lines, and they add up: start 1,240,
// cacao 180 out, a prize of 1,400 in, 18 crates sold for 640, wages of 240
// for 24 hands, and a final of 2,860. The tally panel quotes these rows and
// the probe checks that they sum.

export const LEDGER_ROWS = [
  { label: 'START', amount: 1240 },
  { label: 'PORT: CACAO', amount: -180 },
  { label: 'PRIZE', amount: 1400 },
  { label: 'CARGO SOLD 18 crates', amount: 640 },
  { label: 'CREW WAGES 24 hands', amount: -240 },
];

export const LEDGER_FINAL = 2860;

/** The ledger's final gold, summed from its rows. */
export function ledgerFinal() {
  return LEDGER_ROWS.reduce((sum, row) => sum + row.amount, 0);
}

/** True when the rows sum to the printed final (the probe asserts this). */
export function ledgerChecksOut() {
  return ledgerFinal() === LEDGER_FINAL;
}

/** A signed amount string: +1,240 or −180. */
export function signed(amount) {
  const sign = amount >= 0 ? '+' : '−';
  return `${sign}${Math.abs(amount).toLocaleString('en-US')}`;
}
