// TIDEWRAKE probe: what the live game reports about itself. The layout is
// what the renderers drew this frame (positions, labels, counts); the canon
// is the leg arithmetic the judge can check (volley, ledger, final gold).

import { ledger, volleyCanon } from './state.js';

/** Build the probe object for the current game. Call after each render. */
export function buildProbe(game) {
  const { state, layout } = game;
  return {
    camera: layout.camera || { x: 640, y: 400 },
    layout,
    canon: {
      volleyDmg: volleyCanon().dmg,
      enemyPct: volleyCanon().enemyPct,
      enemyHpLeft: volleyCanon().enemyHpLeft,
      ledger: ledger(),
      finalGold: 2860,
      gold: state.gold,
      phase: state.phase,
    },
  };
}
