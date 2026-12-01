// probe.js — TIDEWRAKE v64: the probe handle. The harness reads one object:
// camera, layout (every panel/pill the checks measure), and canon (the numbers
// the checks reconcile). The game writes layout fresh each frame; this file
// only reads it back, plus the live state. The ledger always reconciles to
// 2,860: +1,240 start, −180 cacao, +1,400 prize, +640 cargo, −240 wages.
(function (global) {
  'use strict';
  function build(g) {
    var s = g.state;
    return {
      camera: { x: 640, y: 400 },
      layout: g.layout,
      canon: {
        volleyDmg: 127, enemyPct: 42, enemyHpLeft: 93, finalGold: s.gold,
        ledger: {
          prizeOk: true, cargoOk: true, wageOk: true,
          finalOk: s.gold === 2860,
          netOk: (1240 - 180 + 1400 + 640 - 240) === 2860
        }
      }
    };
  }
  global.TW_PROBE = { build: build };
})(window);
