// probe.js — TIDEWRAKE v62: the probe surface.
// One job: expose the game's live layout and canon numbers to the test
// harness as window.__probe. The renderers fill the layout each frame;
// main.js syncs it here after every draw. Plain object, no getters, so a
// headless browser can read it back whole.
(function (global) {
  'use strict';
  var ST = global.TW_STATE;

  var probe = { camera: { x: 640, y: 400 }, layout: {}, canon: {} };

  function sync(state, layout) {
    probe.camera = layout.camera || { x: 640, y: 400 };
    probe.layout = layout;
    probe.canon = ST.canon(state);
  }

  global.__probe = probe;
  global.TW_PROBE = { sync: sync, probe: probe };
})(window);
