// The voyage ledger: every gold number in the tally is arithmetic on these
// lines, and the same lines are what the port cards and battle pills quote.
import { CANON } from './state.js';

export function prizeForHull(hull) {
  return hull * CANON.prizePerHull;
}

export function cargoSaleGold(crates) {
  return crates * 35 + 2 * 5;
}

export function wagesGold(hands) {
  return hands * CANON.wagePerHand;
}

export function ledgerRows() {
  return [
    { label: 'START GOLD', value: `+${CANON.goldStart.toLocaleString('en-US')}` },
    { label: 'PORT: CACAO', value: `-${CANON.portCost}` },
    { label: 'PRIZE', value: `+${CANON.prizeGold.toLocaleString('en-US')}` },
    { label: `CARGO SOLD ${CANON.cargoCrates} crates`, value: `+${CANON.cargoGold}` },
    { label: `CREW WAGES ${CANON.crewHands} hands`, value: `-${CANON.wageGold}` },
  ];
}

export function finalGold() {
  return CANON.goldStart - CANON.portCost + CANON.prizeGold
    + CANON.cargoGold - CANON.wageGold;
}

export function checkLedger() {
  const prizeOk = prizeForHull(CANON.prizeHull) === CANON.prizeGold;
  const cargoOk = cargoSaleGold(CANON.cargoCrates) === CANON.cargoGold;
  const wageOk = wagesGold(CANON.crewHands) === CANON.wageGold;
  const finalOk = finalGold() === CANON.goldFinal;
  const netOk = (CANON.prizeGold + CANON.cargoGold - CANON.wageGold - CANON.portCost) === CANON.netGold;
  return { prizeOk, cargoOk, wageOk, finalOk, netOk };
}
