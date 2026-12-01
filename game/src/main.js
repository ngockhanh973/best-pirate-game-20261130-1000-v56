// main.js — TIDEWRAKE v64: the loop. Loads the painted seas, runs the volley
// clock, reads keys edge-triggered (a press lives one frame), stages the four
// shots from the URL, and publishes the game + probe handles the harness reads.
(function (global) {
  'use strict';
  var canvas = document.getElementById('game');
  var ctx = canvas.getContext('2d');
  var params = new URLSearchParams(location.search);
  var shotN = parseInt(params.get('shot') || '0', 10) || 0;
  var game = {
    ready: false, state: null, feel: { shots: [], smoke: [], trauma: 0 },
    clock: 0, layout: {}, images: {}, pressed: null
  };
  game.state = shotN >= 1 && shotN <= 4 ? TW_STATE.staged(shotN) : TW_STATE.base();
  var BG = { sail: 'assets/bg-sail.png', port: 'assets/bg-port.jpg', battle: 'assets/bg-battle.png', tally: 'assets/bg-tally.jpg' };
  var loaded = 0, names = Object.keys(BG);
  names.forEach(function (k) {
    var im = new Image();
    im.onload = function () { game.images[k] = im; if (++loaded === names.length) game.ready = true; };
    im.onerror = function () { console.error('bg failed: ' + BG[k]); game.images[k] = im; if (++loaded === names.length) game.ready = true; };
    im.src = BG[k];
  });
  window.addEventListener('keydown', function (e) {
    var k = e.key;
    if (k === 'Enter' || k === ' ' || k === '1' || k === '2' || k === '3' || k === 'c' || k === 'C') {
      e.preventDefault();
      game.pressed = k.length === 1 ? k.toLowerCase() : k;
    }
  });
  function step(dt) {
    game.clock += dt;
    var s = game.state, p = game.pressed;
    if (p) {
      if (p === 'Enter') game.state = TW_STATE.advance(s);
      else if (p === 'c') TW_STATE.dump(s);
      else if (p === '1' || p === '2' || p === '3') {
        if (s.phase === 'port') TW_STATE.pick(s, +p);
        else if (s.phase === 'battle') TW_STATE.board(s, +p);
      }
      else if (p === ' ') game.clock = 0; // fire now: restart the volley clock
      game.pressed = null;
    }
    var ph = game.state.phase;
    if (ph === 'sail' || ph === 'battle') {
      var balls = TW_ARC.volleyBalls(game.clock);
      game.feel.shots = balls.map(function (t) { return { t: t }; });
    } else game.feel.shots = [];
  }
  function frame(t) {
    var dt = Math.min(0.05, (t - (frame.last || t)) / 1000 || 0.016);
    frame.last = t;
    step(dt);
    game.layout = {};
    var G = { T: TW_THEME, state: game.state, layout: game.layout, images: game.images, wind: TW_WIND, arc: TW_ARC, chart: TW_CHART, hud: TW_HUD, clock: game.clock, feel: game.feel };
    var ph = game.state.phase;
    if (ph === 'sail') TW_RENDER_SAIL.render(ctx, G);
    else if (ph === 'port') TW_RENDER_PORT.render(ctx, G);
    else if (ph === 'battle') TW_RENDER_BATTLE.render(ctx, G);
    else TW_RENDER_TALLY.render(ctx, G);
    window.__probe = TW_PROBE.build(game);
    requestAnimationFrame(frame);
  }
  window.__game = { game: game };
  // __probe is built inside frame(), after every script (including probe.js)
  // has loaded — calling TW_PROBE here would throw, since probe.js loads next.
  requestAnimationFrame(frame);
})(window);
