// wind.js — TIDEWRAKE v64: the wind model. The wind is the twist: it bends
// every shot, so the game shows it three ways — compass, streaks, READ count.
// v64 rework (direct user feedback on v63): the wind is NO LONGER six bright
// teal rulers across the picture. The yard-number pills are gone. The wind is
// now a light texture on the open sea — short thin dashed streaks, low alpha,
// drawn only where no ship, arc or pill sits. A streak that would cross a
// solid object is simply not drawn.
(function (global) {
  'use strict';
  var POINTS = { N: 0, NE: 45, E: 90, SE: 135, S: 180, SW: 225, W: 270, NW: 315 };
  var LEG_WIND = { from: 'NW 14', point: 'NW', kt: 14, veersTo: 'W 18', veerInH: 18 };
  var BATTLE_WIND = { from: 'W 18', point: 'W', kt: 18, veersTo: null, veerInH: 0 };
  var LANE_KT = 2.2;
  function needleDeg(p) { return POINTS[p] == null ? 315 : POINTS[p]; }
  function travelDeg(p) { return (needleDeg(p) + 180) % 360; }
  function pointOfSail(label) { return label === 'W 18' ? 'CLOSE HAUL' : 'BEAM REACH'; }
  function bendDeg(phase) { return phase === 'battle' || phase === 'tally' ? 5 : 7; }
  function readLine(s) {
    if (s.phase === 'battle' || s.phase === 'tally') return 'READ 3/3 ✓ — W 18 AS CALLED · BENDS 5°';
    if (s.phase === 'port') return 'READ 2/3 — VEERS → W 18 IN 18 h · CALLED';
    return 'READ 1/3 — NW 14 · BENDS 7°';
  }
  function readShort(s) { return s.windReads >= 3 ? 'READ 3/3 ✓ ALL RIGHT' : 'READ ' + s.windReads + '/3'; }
  // Exclusion rects, measured off the v63 shots: ships, arc band, pills.
  // A streak is kept only when its centre AND both ends clear every rect.
  function sailRects() {
    return [
      { x: 55, y: 325, w: 330, h: 300 },   // player ship + sails
      { x: 945, y: 225, w: 300, h: 380 },  // enemy ship + sails
      { x: 360, y: 412, w: 760, h: 72 },   // cannon arc band
      { x: 825, y: 324, w: 445, h: 40 },   // SAIL HO pill
      { x: 470, y: 364, w: 340, h: 38 },   // RANGE pill
      { x: 470, y: 520, w: 330, h: 38 },   // RUM SHOT pill
      { x: 470, y: 556, w: 330, h: 38 }    // 2ND SLOOP pill
    ];
  }
  function battleRects() {
    return [
      { x: 55, y: 350, w: 330, h: 280 },
      { x: 945, y: 225, w: 300, h: 380 },
      { x: 360, y: 435, w: 760, h: 78 },   // arc band (bow 507)
      { x: 855, y: 318, w: 410, h: 40 },   // CRIMSON pill
      { x: 470, y: 352, w: 340, h: 38 },   // BEFORE pill
      { x: 470, y: 388, w: 420, h: 38 },   // AFTER pill
      { x: 470, y: 520, w: 330, h: 38 },   // RUM SHOT pill
      { x: 800, y: 455, w: 110, h: 30 },   // -29 x2
      { x: 800, y: 525, w: 110, h: 30 }    // -69
    ];
  }
  function insideAny(x, y, rects) {
    for (var i = 0; i < rects.length; i++) {
      var r = rects[i];
      if (x >= r.x - 8 && x <= r.x + r.w + 8 && y >= r.y - 8 && y <= r.y + r.h + 8) return true;
    }
    return false;
  }
  // Seeded scatter of short streaks. Deterministic: the same sea every run.
  function streaksFor(phase) {
    var rects = phase === 'battle' ? battleRects() : sailRects();
    var out = [], seed = 64, i, x, y, len;
    function rnd() { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }
    for (i = 0; i < 60 && out.length < 14; i++) {
      x = 390 + rnd() * 540; y = 395 + rnd() * 195; len = 34 + rnd() * 38;
      if (insideAny(x, y, rects)) continue;
      if (insideAny(x - len / 2, y, rects) || insideAny(x + len / 2, y, rects)) continue;
      out.push({ x: Math.round(x - len / 2), y: Math.round(y), len: Math.round(len) });
    }
    return out;
  }
  // v64: REMOVED. The user found the lanes covered the picture ("rối quá, nó
  // che hết hình"), so the sea carries no lane lines at all. The wind still
  // reads through the compass, the READ strip, the bent arc and the small
  // WIND LANE pill. Kept as a no-op so the call sites stay honest: 0 streaks.
  function drawStreaks(ctx, phase) { return 0; }
  global.TW_WIND = { LEG_WIND: LEG_WIND, BATTLE_WIND: BATTLE_WIND, LANE_KT: LANE_KT, needleDeg: needleDeg, travelDeg: travelDeg, pointOfSail: pointOfSail, bendDeg: bendDeg, readLine: readLine, readShort: readShort, drawStreaks: drawStreaks, streaksFor: streaksFor };
})(window);
