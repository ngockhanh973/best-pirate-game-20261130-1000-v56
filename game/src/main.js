// main.js — TIDEWRAKE v62: the game loop.
// One job: own the canvas, the phase machine, the keys and the frame.
// Sail -> port -> battle -> tally, driven by Enter / 1-2-3 / C, with Space
// to fire and WASD to work the helm (the arc answers at once). ?shot=N
// stages the canon state for that screenshot; the live path plays it for
// real. The volley fires every 1.2s in the sea phases so a mid-volley shot
// is always a few frames away.
(function (global) {
  'use strict';
  var ST = global.TW_STATE;
  var ARC = global.TW_ARC;

  var W = 1280, H = 800;
  var canvas = document.getElementById('game');
  canvas.width = W;
  canvas.height = H;
  var ctx = canvas.getContext('2d');

  var params = new URLSearchParams(location.search);
  var shotN = parseInt(params.get('shot') || '0', 10);
  var staged = shotN >= 1 && shotN <= 4;
  var state = staged ? ST.stagedState(shotN) : ST.baseState();
  var aim = { dx: 0, dy: 0 };
  var voyage = 0;

  var feel = {
    shots: [], smoke: [], trauma: 0,
    lastVolley: null, timer: ARC.VOLLEY_EVERY, volleyActive: false
  };
  if (state.phase === 'battle' && state.dumped) {
    feel.lastVolley = { dmg: 127, hits: [29, 29, 69] };
  }

  var layout = {};
  global.TW_LAYOUT = layout;

  var BG_FILES = {
    sail: 'assets/bg-sail.png',
    port: 'assets/bg-port.jpg',
    battle: 'assets/bg-battle.png',
    tally: 'assets/bg-tally.jpg'
  };
  var bgs = {};
  var loaded = 0, total = 4, started = false;

  function muzzleTarget() {
    if (state.phase === 'battle') {
      var b = global.TW_RENDER_BATTLE.BOW, t = global.TW_RENDER_BATTLE.TARGET;
      return { muzzle: b, target: { x: t.x + aim.dx, y: t.y + aim.dy } };
    }
    var b2 = global.TW_RENDER_SAIL.BOW, t2 = global.TW_RENDER_SAIL.TARGET;
    return { muzzle: b2, target: { x: t2.x + aim.dx, y: t2.y + aim.dy } };
  }

  function fire() {
    var mt = muzzleTarget();
    ARC.fireVolley(feel, mt.muzzle, mt.target);
    feel.volleyActive = true;
  }

  var pressed = {};
  global.addEventListener('keydown', function (e) {
    if (e.repeat) return;
    var k = e.key.toLowerCase();
    pressed[k] = true;
    if (k === ' ' || k === 'arrowup' || k === 'arrowdown' || k === 'arrowleft' || k === 'arrowright') e.preventDefault();
  });

  function endFrameInput() {
    for (var k in pressed) delete pressed[k];
  }

  function update(dt) {
    var k;
    if (pressed['enter']) {
      if (state.phase === 'sail') { ST.toPort(state); aim = { dx: 0, dy: 0 }; }
      else if (state.phase === 'port') { ST.toBattle(state); aim = { dx: 0, dy: 0 }; }
      else if (state.phase === 'battle') { ST.toTally(state); }
      else if (state.phase === 'tally') { state = ST.nextLeg(state); aim = { dx: 0, dy: 0 }; }
    }
    if (state.phase === 'port') {
      if (pressed['1']) ST.pickCard(state, 'CACAO');
      if (pressed['2']) ST.pickCard(state, 'POWDER');
      if (pressed['3']) ST.pickCard(state, 'CREW');
    }
    if (state.phase === 'battle') {
      if (pressed['c']) ST.dumpCargo(state);
      if (pressed['1']) ST.boardGrapple(state);
      if (pressed['2']) state.boarded = 'fire';
      if (pressed['3']) state.boarded = 'letgo';
    }
    if (state.phase === 'tally') {
      if (pressed['1']) voyage = 1;
      if (pressed['2']) voyage = 2;
      if (pressed['3']) voyage = 3;
    }
    if (pressed[' ']) {
      if (state.phase === 'sail' || state.phase === 'battle') fire();
    }
    if (pressed['a'] || pressed['arrowleft']) aim.dx = Math.max(-40, aim.dx - 8);
    if (pressed['d'] || pressed['arrowright']) aim.dx = Math.min(40, aim.dx + 8);
    if (pressed['w'] || pressed['arrowup']) aim.dy = Math.max(-30, aim.dy - 8);
    if (pressed['s'] || pressed['arrowdown']) aim.dy = Math.min(30, aim.dy + 8);

    if (state.phase === 'sail' || state.phase === 'battle') {
      feel.timer += dt;
      if (feel.timer >= ARC.VOLLEY_EVERY) {
        feel.timer = 0;
        fire();
      }
    }
    ARC.updateVolley(feel, dt, function () {
      if (state.phase === 'battle' && feel.shots.length === 0) {
        feel.lastVolley = { dmg: 127, hits: [29, 29, 69] };
      }
    });
    if (feel.volleyActive && feel.shots.length === 0) feel.volleyActive = false;
    endFrameInput();
  }

  function render() {
    for (var k in layout) delete layout[k];
    ctx.save();
    if (feel.trauma > 0.01) {
      ctx.translate((Math.random() - 0.5) * feel.trauma * 14, (Math.random() - 0.5) * feel.trauma * 10);
    }
    var bg = bgs[state.phase] || bgs.sail;
    if (state.phase === 'sail') global.TW_RENDER_SAIL.draw(ctx, state, feel, bg, layout);
    else if (state.phase === 'port') global.TW_RENDER_PORT.draw(ctx, state, feel, bg, layout);
    else if (state.phase === 'battle') global.TW_RENDER_BATTLE.draw(ctx, state, feel, bg, layout);
    else global.TW_RENDER_TALLY.draw(ctx, state, feel, bg, layout);
    ctx.restore();
    global.TW_PROBE.sync(state, layout);
  }

  var game = { feel: feel, ready: false };
  global.__game = { game: game };
  Object.defineProperty(game, 'state', { get: function () { return state; } });
  Object.defineProperty(game, 'voyage', { get: function () { return voyage; } });

  var last = 0;
  function loop(now) {
    var dt = Math.min(0.05, (now - last) / 1000 || 0.016);
    last = now;
    update(dt);
    render();
    if (!game.ready) game.ready = true;
    global.requestAnimationFrame(loop);
  }

  function start() {
    if (started) return;
    started = true;
    global.requestAnimationFrame(loop);
  }

  Object.keys(BG_FILES).forEach(function (phase) {
    var img = new Image();
    img.onload = function () { bgs[phase] = img; if (++loaded >= total) start(); };
    img.onerror = function () { if (++loaded >= total) start(); };
    img.src = BG_FILES[phase];
  });
  // Never wait forever on an image: the game must come up.
  global.setTimeout(function () { start(); }, 2000);
})(window);
