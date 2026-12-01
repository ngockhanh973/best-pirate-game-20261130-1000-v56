// arc.js — TIDEWRAKE v62: the cannon arc and the volley.
// One job: the arc from the bow to the enemy, the 5 balls in flight, and the
// damage the volley lands. A volley is 5 balls over 0.85s, fired every 1.2s;
// 3 hit for 29 + 29 + 69 = 127 damage, and the enemy hull falls to 93/220.
(function (global) {
  'use strict';
  var T = global.TW_THEME;

  var VOLLEY_SECS = 0.85;
  var VOLLEY_EVERY = 1.2;
  var BALL_STAGGER = 0.07;

  function quadPoint(p0, p1, p2, t) {
    var u = 1 - t;
    return {
      x: u * u * p0.x + 2 * u * t * p1.x + t * t * p2.x,
      y: u * u * p0.y + 2 * u * t * p1.y + t * t * p2.y
    };
  }

  function arcGeom(muzzle, target) {
    var mx = (muzzle.x + target.x) / 2;
    var my = (muzzle.y + target.y) / 2 - 180;
    return { p0: { x: muzzle.x, y: muzzle.y }, p1: { x: mx, y: my }, p2: { x: target.x, y: target.y } };
  }

  function fireVolley(feel, muzzle, target) {
    var g = arcGeom(muzzle, target);
    for (var i = 0; i < 5; i++) {
      feel.shots.push({ t: -i * BALL_STAGGER / VOLLEY_SECS, g: g, target: target });
    }
    feel.trauma = Math.min(0.35, feel.trauma + 0.22);
    for (var j = 0; j < 6; j++) {
      feel.smoke.push({
        x: muzzle.x + (Math.random() - 0.5) * 30,
        y: muzzle.y + (Math.random() - 0.5) * 16,
        r: 8 + Math.random() * 14, life: 0.9, max: 0.9,
        vx: -20 - Math.random() * 30, vy: -14 - Math.random() * 20
      });
    }
  }

  function updateVolley(feel, dt, onHit) {
    var i, s;
    for (i = feel.shots.length - 1; i >= 0; i--) {
      s = feel.shots[i];
      s.t += dt / VOLLEY_SECS;
      if (s.t >= 1) {
        feel.shots.splice(i, 1);
        feel.smoke.push({
          x: s.target.x + (Math.random() - 0.5) * 40,
          y: s.target.y + (Math.random() - 0.5) * 24,
          r: 10 + Math.random() * 12, life: 0.7, max: 0.7,
          vx: 0, vy: -10
        });
        if (onHit) onHit(s);
      }
    }
    for (i = feel.smoke.length - 1; i >= 0; i--) {
      var p = feel.smoke[i];
      p.life -= dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.r += 12 * dt;
      if (p.life <= 0) feel.smoke.splice(i, 1);
    }
    feel.trauma = Math.max(0, feel.trauma - dt * 0.9);
  }

  function drawArc(ctx, muzzle, target, feel) {
    var g = arcGeom(muzzle, target);
    ctx.save();
    // Faint gold curve so the arc reads even between volleys.
    ctx.strokeStyle = 'rgba(232,182,76,0.55)';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(g.p0.x, g.p0.y);
    ctx.quadraticCurveTo(g.p1.x, g.p1.y, g.p2.x, g.p2.y);
    ctx.stroke();
    // Smoke first (behind the balls).
    feel.smoke.forEach(function (p) {
      ctx.fillStyle = 'rgba(240,230,210,' + (0.5 * p.life / p.max).toFixed(2) + ')';
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();
    });
    // The balls in flight, gold with a dark rim.
    feel.shots.forEach(function (s) {
      if (s.t < 0 || s.t > 1) return;
      var pt = quadPoint(s.g.p0, s.g.p1, s.g.p2, s.t);
      ctx.fillStyle = T.GOLD;
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, 8, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = T.INK;
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.fillStyle = 'rgba(255,255,255,0.65)';
      ctx.beginPath();
      ctx.arc(pt.x - 2.5, pt.y - 2.5, 2.5, 0, Math.PI * 2);
      ctx.fill();
    });
    // Target ring on the enemy hull.
    ctx.strokeStyle = T.GOLD;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(target.x, target.y, 28, 0, Math.PI * 2);
    ctx.stroke();
    ctx.strokeStyle = 'rgba(232,182,76,0.5)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(target.x, target.y, 36, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }

  function drawDamage(ctx, target, lastVolley) {
    if (!lastVolley) return;
    ctx.save();
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '900 44px ' + T.FONT_HEAD;
    ctx.lineJoin = 'round';
    ctx.strokeStyle = T.INK;
    ctx.lineWidth = 7;
    ctx.strokeText('−29 ×2', target.x - 80, target.y - 70);
    ctx.fillStyle = '#e2483d';
    ctx.fillText('−29 ×2', target.x - 80, target.y - 70);
    ctx.font = '900 54px ' + T.FONT_HEAD;
    ctx.lineWidth = 8;
    ctx.strokeText('−69', target.x - 70, target.y - 8);
    ctx.fillStyle = '#e2483d';
    ctx.fillText('−69', target.x - 70, target.y - 8);
    ctx.restore();
  }

  global.TW_ARC = {
    VOLLEY_SECS: VOLLEY_SECS, VOLLEY_EVERY: VOLLEY_EVERY,
    quadPoint: quadPoint, arcGeom: arcGeom,
    fireVolley: fireVolley, updateVolley: updateVolley,
    drawArc: drawArc, drawDamage: drawDamage
  };
})(window);
