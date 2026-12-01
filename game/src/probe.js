// TIDEWRAKE v59 — probe: the test surface. Exposes the game and a
// read-only probe object so the shoot script can check the canon, the
// layout and the camera without touching the renderers.
//
// window.__game = { game }          (state, feel, ready)
// window.__probe = { layout, canon, camera }
//   layout: the rects/labels the current shot drew (ship bow, arc muzzle,
//           behaviour panel, bottom bar, cards, grade, ...)
//   canon:  ledger checks + final gold (the tally must add to 2,860)
//   camera: { x: 640, y: 400 } — the fixed anchor of every shot

import { ledgerChecks, FINAL_GOLD } from './state.js';

export function installProbe(game) {
  window.__game = { game };
  window.__probe = {
    get layout() {
      return game.layout;
    },
    // Top-level headline size (the shoot script reads s.headlinePx).
    get headlinePx() {
      return game.layout.headlinePx;
    },
    get canon() {
      return {
        ledger: ledgerChecks(),
        finalGold: FINAL_GOLD,
        gold: game.state.gold,
      };
    },
    get camera() {
      return { x: game.camera.x, y: game.camera.y };
    },
  };
}
