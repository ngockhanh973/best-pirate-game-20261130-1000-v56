// economy.js — gold, cargo and the prices that move them. The leg's ledger
// is built from these numbers: cacao bought in port, a prize for the sloop,
// cargo sold at the tally and wages for the hands.

export const PRICES = {
  cacaoCrate: 15, // gold per crate (12 crates cost 180).
  powderKeg: 17, // gold per keg (8 kegs cost 140, rounded from 136).
  handWage: 10, // gold per hand per leg (24 hands cost 240).
  cargoSalePerCrate: 35, // gold per crate sold (18 crates bring 640, rounded).
};

/** Gold for buying `crates` of cacao at the port. */
export function cacaoCost(crates) {
  return crates * PRICES.cacaoCrate;
}

/** Gold for buying `kegs` of powder at the port. */
export function powderCost(kegs) {
  return Math.round(kegs * PRICES.powderKeg);
}

/** Wages for `hands` over one leg. */
export function wages(hands) {
  return hands * PRICES.handWage;
}

/** Gold from selling `crates` of cargo at the tally. */
export function cargoSaleGold(crates) {
  return Math.round(crates * PRICES.cargoSalePerCrate);
}

/** Format gold with a thousands separator (1,240 not 1240). */
export function gold(n) {
  return n.toLocaleString('en-US');
}
