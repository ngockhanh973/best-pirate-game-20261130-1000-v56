// probe.js — the harness window (what the shoot script reads).
// The shoot script polls two globals: window.__game.game (ready + state
// + feel) and window.__probe. The probe's shape is fixed by the harness:
//   window.__probe = {
//     camera: { x: 640, y: 400 },          // top level (the anchor)
//     headlinePx: 84,                      // top level (the headline size)
//     layout: { ship, arc, behaviour, ... }, // the render's boxes
//     canon: { ledger, finalGold },        // the tally's accounts
//   }
// The renders return the inner `layout` object; this file lifts the
// camera, the headline size, and the canon to the top level the harness
// reads. The state is the game's own state (the same reference, so the
// probe always sees the live numbers).

export function installProbe(game) {
  game.ready = true;
  window.__game = { game };
  updateProbe(game);
}

// After each render, rebuild the probe from the fresh layout.
export function updateProbe(game) {
  const layout = game.layout || {};
  window.__probe = {
    camera: layout.camera || { x: 640, y: 400 },
    headlinePx: layout.headline ? layout.headline.headlinePx || 0 : 0,
    layout,
    canon: layout.canon || { ledger: {}, finalGold: 0 },
  };
  if (window.__game) window.__game.game = game;
}
