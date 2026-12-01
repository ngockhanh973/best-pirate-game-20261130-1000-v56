// arc.js — TIDEWRAKE v64: the cannon arc. Five balls ride one bent trajectory
// from the bow to the enemy: the wind bends every shot, so the arc is the
// twist made visible. A volley lasts 0.85s and fires every 1.2s; the five
// balls are staggered so a mid-volley moment is always catchable.
(function (global) {
  'use strict';
  var VOLLEY_S = 0.85, CYCLE_S = 1.2;
  // Quadratic bezier from bow to target, lifted toward the wind.
  function arcPoint(bow, target, lift, t) {
    var mx = (bow.x + target.x) / 2, my = Math.min(bow.y, target.y) - lift;
    var u = 1 - t;
    return {
      x: u * u * bow.x + 2 * u * t * mx + t * t * target.x,
      y: u * u * bow.y + 2 * u * t * my + t * t * target.y
    };
  }
  function drawArc(ctx, bow, target, lift, balls) {
    ctx.save();
    ctx.strokeStyle = 'rgba(255,240,200,0.9)'; ctx.lineWidth = 4;
    ctx.beginPath();
    for (var i = 0; i <= 24; i++) {
      var p = arcPoint(bow, target, lift, i / 24);
      if (i === 0) ctx.moveTo(p.x, p.y); else ctx.lineTo(p.x, p.y);
    }
    ctx.stroke();
    ctx.strokeStyle = 'rgba(201,162,39,0.85)'; ctx.lineWidth = 2;
    ctx.stroke();
    var maxT = -1;
    for (var j = 0; j < balls.length; j++) {
      var t = balls[j]; if (t > maxT) maxT = t;
      var bp = arcPoint(bow, target, lift, t);
      ctx.fillStyle = '#e8b73c'; ctx.strokeStyle = '#241a12'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(bp.x, bp.y, 8, 0, 7); ctx.fill(); ctx.stroke();
    }
    ctx.restore();
    return { muzzle: { x: bow.x, y: bow.y }, maxT: maxT };
  }
  // Volley timing: balls share one clock, staggered 0.06s apart.
  function volleyBalls(clock) {
    var c = clock % CYCLE_S;
    if (c > VOLLEY_S) return [];
    var out = [];
    for (var j = 0; j < 5; j++) {
      var t = (c - j * 0.06) / VOLLEY_S;
      if (t >= 0 && t <= 1) out.push(t);
    }
    return out;
  }
  var CANON = { volleyDmg: 127, enemyPct: 42, enemyHpLeft: 93, hits: [29, 29, 69] };
  global.TW_ARC = { drawArc: drawArc, volleyBalls: volleyBalls, arcPoint: arcPoint, CANON: CANON, VOLLEY_S: VOLLEY_S, CYCLE_S: CYCLE_S };
})(window);
