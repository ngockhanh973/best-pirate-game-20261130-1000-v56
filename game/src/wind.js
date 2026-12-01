// wind.js — TIDEWRAKE v62: the wind model.
// One job: where the wind comes from, where it veers, how far a shot bends,
// and the wind lanes it draws on the sea. The wind is the twist: it bends
// every shot, so the game shows it three ways — compass, lanes, READ count.
(function (global) {
  'use strict';

  // Compass point -> degrees the needle points (wind comes FROM here).
  var POINTS = { N: 0, NE: 45, E: 90, SE: 135, S: 180, SW: 225, W: 270, NW: 315 };
  // Point of sail by wind angle off the bow: beam reach is the fast point.
  var POINTS_OF_SAIL = { 'NW 14': 'BEAM REACH', 'W 18': 'CLOSE HAUL' };
  var BEND = { sail: 7, battle: 5 };

  // The wind the leg sails in, and where it veers to.
  var LEG_WIND = { from: 'NW 14', point: 'NW', kt: 14, veersTo: 'W 18', veerInH: 18 };
  var BATTLE_WIND = { from: 'W 18', point: 'W', kt: 18, veersTo: null, veerInH: 0 };

  // Lane bonus: sailing a marked wind lane adds knots. Base 7.0 + 2.2 = 9.2
  // on a beam reach; base 6.2 + 2.2 = 8.4 on a close haul.
  var LANE_KT = 2.2;

  function needleDeg(point) { return POINTS[point] == null ? 315 : POINTS[point]; }

  // Direction the wind travels (opposite its source): the lanes run this way.
  function travelDeg(point) { return (needleDeg(point) + 180) % 360; }

  function pointOfSail(windLabel) {
    return POINTS_OF_SAIL[windLabel] || 'BEAM REACH';
  }

  function bendDeg(phase) { return BEND[phase] || 7; }

  // READ THE WIND: three reads a leg. Each read names the wind, the point of
  // sail and the bend it puts on the shot, and the third one calls the veer.
  function readLine(s) {
    if (s.phase === 'battle' || s.phase === 'tally') {
      return 'READ 3/3 ✓ — W 18 AS CALLED · BENDS 5°';
    }
    if (s.phase === 'port') {
      return 'READ 2/3 — VEERS → W 18 IN 18 h · CALLED';
    }
    return 'READ 1/3 — NW 14 · BEAM REACH · BENDS 7°';
  }

  function readShort(s) {
    if (s.windReads >= 3) return 'READ 3/3 ✓ ALL RIGHT';
    return 'READ ' + s.windReads + '/3';
  }

  // Wind lanes: translucent streaks on the open sea, running the way the
  // wind travels, with chevrons for direction. Drawn by the game loop over
  // the painted sea and under the HUD, so the wind is visible geometry —
  // not just a number in a panel. Centres sit in open water, clear of both
  // ships.
  function drawWindLanes(ctx, point, label) {
    var ang = travelDeg(point) * Math.PI / 180;
    var lanes = [
      { x: 620, y: 570 }, { x: 840, y: 480 }, { x: 960, y: 650 },
      { x: 560, y: 700 }, { x: 1120, y: 640 }, { x: 380, y: 700 }
    ];
    var i, j;
    for (i = 0; i < lanes.length; i++) {
      ctx.save();
      ctx.translate(lanes[i].x, lanes[i].y);
      ctx.rotate(ang);
      ctx.fillStyle = 'rgba(190,230,220,0.14)';
      ctx.beginPath();
      if (ctx.roundRect) ctx.roundRect(-420, -11, 840, 22, 11);
      else ctx.rect(-420, -11, 840, 22);
      ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,0.30)';
      for (j = -3; j <= 3; j++) {
        var cx = j * 110;
        ctx.beginPath();
        ctx.moveTo(cx - 8, -7);
        ctx.lineTo(cx + 8, 0);
        ctx.lineTo(cx - 8, 7);
        ctx.lineTo(cx - 2, 0);
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();
    }
    if (label) {
      ctx.save();
      ctx.font = 'bold 13px "Trebuchet MS", sans-serif';
      ctx.fillStyle = 'rgba(255,255,255,0.55)';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      // Label on lane 2 (840,480): lane 1's label sat under the 2ND SLOOP
      // pill in the sail shot, and the lower lanes sit under the HUD.
      ctx.fillText('WIND LANE', lanes[1].x, lanes[1].y - 22);
      ctx.restore();
    }
    return lanes.length;
  }

  global.TW_WIND = {
    POINTS: POINTS, LEG_WIND: LEG_WIND, BATTLE_WIND: BATTLE_WIND,
    LANE_KT: LANE_KT, needleDeg: needleDeg, travelDeg: travelDeg,
    pointOfSail: pointOfSail, bendDeg: bendDeg,
    readLine: readLine, readShort: readShort, drawWindLanes: drawWindLanes
  };
})(window);
