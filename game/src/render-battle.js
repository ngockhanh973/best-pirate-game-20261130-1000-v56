// render-battle.js — TIDEWRAKE v62: the battle phase (shot 3).
// One job: draw the dump-cargo turning point. Six crates go overboard on
// code, the heel falls 20° to 9°, the shot finds her, and the volley lands
// 127 damage — the enemy hull reads 93/220. The painted ships come from
// bg-battle.png; the lanes, arc, crates, damage and HUD are the game loop.
(function (global) {
  'use strict';
  var T = global.TW_THEME;
  var HUD = global.TW_HUD;
  var ARC = global.TW_ARC;
  var W = global.TW_WIND;

  var BOW = { x: 367, y: 507 };
  var TARGET = { x: 1040, y: 500 };
  // Crates dumped from the stern into open water: y 532–586, clear of the
  // wind panel (top 592) and of the hold panel (left 372). Earlier they
  // sat at y 582–736 and the wind panel hid four of the six.
  var CRATES = [
    { x: 120, y: 540, r: 0.4 }, { x: 200, y: 562, r: -0.3 }, { x: 280, y: 532, r: 0.7 },
    { x: 150, y: 572, r: -0.6 }, { x: 320, y: 568, r: 0.2 }, { x: 90, y: 552, r: 0.9 }
  ];

  function drawCrates(ctx) {
    CRATES.forEach(function (c) {
      ctx.save();
      ctx.translate(c.x, c.y);
      ctx.rotate(c.r);
      ctx.fillStyle = '#8a5a2e';
      ctx.fillRect(-14, -14, 28, 28);
      ctx.strokeStyle = T.INK;
      ctx.lineWidth = 2;
      ctx.strokeRect(-14, -14, 28, 28);
      ctx.fillStyle = '#b98a4e';
      ctx.fillRect(-14, -14, 28, 8);
      ctx.restore();
    });
  }

  function draw(ctx, s, feel, bg, layout) {
    T.cover(ctx, bg, 0, 0, 1280, 800);
    var lanes = W.drawWindLanes(ctx, s.windPoint, true);
    if (s.dumped) drawCrates(ctx);
    ARC.drawArc(ctx, BOW, TARGET, feel);
    if (feel.lastVolley) ARC.drawDamage(ctx, TARGET, feel.lastVolley);

    HUD.topBar(ctx, s, layout);
    HUD.goalPanel(ctx, s, 16, 84, 430, 90, layout);
    HUD.shipPanel(ctx, s, 830, 84, 434, layout);
    // Short title + 15px stages: the 300px panel fits the full BROADSIDE
    // line without cutting it at the right edge.
    HUD.behaviourPanel(ctx, s, 16, 300, 300, layout,
      { title: 'ENEMY BEHAVIOUR — FEN ROOK', fontPx: 15, showStatus: true });

    T.headline(ctx, 'DUMP CARGO', 640, 245, 84);
    T.headline(ctx, 'HEEL 20° TO 9° — THE SHOT FINDS HER', 640, 300, 26, T.GOLD, T.INK);

    T.pill(ctx, 500, 322, 280, 38, T.RED_DARK, T.GOLD);
    T.text(ctx, 'BEFORE — HEEL 20° · WIDE', 640, 341, 'bold 17px ' + T.FONT_BODY, T.CREAM, 'center', 'middle');
    T.pill(ctx, 400, 368, 480, 38, '#6b6b1e', T.GOLD);
    T.text(ctx, 'AFTER DUMP — 6 CRATES OVERBOARD · HEEL 9° · ON TARGET', 640, 387,
      'bold 16px ' + T.FONT_BODY, T.CREAM, 'center', 'middle');

    T.pill(ctx, 920, 322, 340, 38, T.NAVY_DARK, T.GOLD);
    T.text(ctx, 'CRIMSON SLOOP · HULL 42% · FLEEING', 1090, 341,
      'bold 17px ' + T.FONT_BODY, T.CREAM, 'center', 'middle');

    T.pill(ctx, 590, 478, 200, 36, T.CREAM, T.INK);
    T.text(ctx, 'RUM SHOT · 271 m', 690, 496, 'bold 17px ' + T.FONT_BODY, T.INK, 'center', 'middle');

    ctx.save();
    ctx.font = 'bold 20px ' + T.FONT_BODY;
    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';
    ctx.lineJoin = 'round';
    ctx.strokeStyle = T.INK;
    ctx.lineWidth = 4;
    // Right-aligned at the canvas edge so the hold panel (right edge 860)
    // never covers the start of the line.
    ctx.strokeText('VOLLEY 127 DMG · HULL 93/220', 1264, 625);
    ctx.fillStyle = T.CREAM;
    ctx.fillText('VOLLEY 127 DMG · HULL 93/220', 1264, 625);
    ctx.restore();

    HUD.windPanel(ctx, s, 16, 592, 340, 150, layout);
    HUD.holdCrewPanel(ctx, s, 372, 592, 488, 120, layout, false);

    var by = 718, bh = 34;
    T.pill(ctx, 372, by, 150, bh, T.GOLD_DARK, T.GOLD);
    T.text(ctx, '✓ GRAPPLE', 447, by + 17, 'bold 17px ' + T.FONT_BODY, T.CREAM, 'center', 'middle');
    T.pill(ctx, 532, by, 150, bh, T.NAVY_DARK, T.GOLD);
    T.text(ctx, 'FIRE', 607, by + 17, 'bold 17px ' + T.FONT_BODY, T.CREAM, 'center', 'middle');
    T.pill(ctx, 692, by, 150, bh, T.NAVY_DARK, T.GOLD);
    T.text(ctx, 'LET GO', 767, by + 17, 'bold 17px ' + T.FONT_BODY, T.CREAM, 'center', 'middle');

    if (s.boarded === 'grapple') {
      T.pill(ctx, 852, by, 150, bh, T.RED_DARK, T.GOLD);
      T.text(ctx, 'GRAPPLED', 927, by + 17, 'bold 17px ' + T.FONT_BODY, T.CREAM, 'center', 'middle');
      layout.boarded = { x: 852, y: by, w: 150, h: bh };
    }

    HUD.bottomBar(ctx, s, layout);

    layout.camera = { x: 640, y: 400 };
    layout.ship = { bow: { x: BOW.x, y: BOW.y } };
    layout.arc = { muzzle: { x: BOW.x, y: BOW.y } };
    layout.targetRing = { x: TARGET.x, y: TARGET.y, r: 28 };
    layout.minus69 = { x: TARGET.x - 70, y: TARGET.y - 8 };
    layout.board = {
      grapple: { x: 372, y: by, w: 150, h: bh },
      fire: { x: 532, y: by, w: 150, h: bh },
      letgo: { x: 692, y: by, w: 150, h: bh }
    };
    layout.windLanes = { count: lanes };
    layout.phase = 'battle';
  }

  global.TW_RENDER_BATTLE = { draw: draw, BOW: BOW, TARGET: TARGET };
})(window);
