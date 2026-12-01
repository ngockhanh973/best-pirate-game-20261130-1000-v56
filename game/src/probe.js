// TIDEWRAKE v61 — the probe hook: what the screenshot checker reads.
// window.__probe carries the camera anchor, every panel's box, and the
// canon numbers recomputed from the ledger, so a check can verify the
// shots without trusting the pixels.
import { LEDGER, LEDGER_FINAL } from './state.js';
import { volleySummary } from './arc.js';

export function buildProbe(game) {
  const s = game.state;
  const sum = LEDGER.reduce((a, r) => a + r.value, 0);
  const v = volleySummary();
  return {
    camera: game.camera,
    layout: game.layout,
    canon: {
      ledger: {
        startOk: LEDGER[0].value === 1240,
        cacaoOk: LEDGER[1].value === -180,
        prizeOk: LEDGER[2].value === 1400,
        cargoOk: LEDGER[3].value === 640,
        wageOk: LEDGER[4].value === -240,
        finalOk: sum === LEDGER_FINAL,
        netOk: s.phase !== 'tally' || sum === s.gold,
      },
      finalGold: LEDGER_FINAL,
      volleyDmg: v.total,
      enemyPct: v.enemyPct,
      enemyHpLeft: v.enemyHpLeft,
    },
  };
}
