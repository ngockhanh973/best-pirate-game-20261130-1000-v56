// render-sail.js — TIDEWRAKE v62: the sail phase (shot 1).
// One job: draw the open-sea thesis shot. The painted sea and ships come
// from bg-sail.png; the game loop draws the wind lanes, the cannon arc with
// its 5 gold balls, the target ring and every HUD panel over it.
(function (global) {
  'use strict';
  var T = global.TW_THEME;
  var ST = global.TW_STATE;
  var W = global.TW_WIND;
  var HUD = global.TW_HUD;
  var ARC = global.TW_ARC;
  var CHART = global.TW_CHART;

  var BOW = { x: 367, y: 480 };
  var TARGET = { x: 1030, y: 490 };

  function draw(ctx, s, feel, bg, layout) {
    T.cover(ctx, bg, 0, 0, 1280, 800);
    var lanes = W.drawWindLanes(ctx, s.windPoint, true);
    ARC.drawArc(ctx, BOW, TARGET, feel);

    HUD.topBar(ctx, s, layout);
    HUD.goalPanel(ctx, s, 16, 84, 430, 90, layout);
    // No status line here: the SAIL HO pill carries range + closing, and a
    // 5-line panel would run into the headline.
    HUD.behaviourPanel(ctx, s, 830, 84, 434, layout,
      { title: 'ENEMY BEHAVIOUR — CAPT. FEN ROOK', fontPx: 16, showStatus: false });

    // Storm warning under the goal — ends clear of the headline.
    T.pill(ctx, 16, 182, 270, 32, T.NAVY_DARK, T.GOLD);
    T.text(ctx, 'STORM NE · GUSTS 26 KT', 151, 198, 'bold 17px ' + T.FONT_BODY, T.CREAM, 'center', 'middle');

    T.headline(ctx, 'THE WIND BENDS THE SHOT', 640, 264, 82);
    T.headline(ctx, 'HEEL 14° · WIND NW 14 · SHOT BENDS 7° — FIRE ON THE ROLL',
      640, 312, 26, T.GOLD, T.INK);

    T.pill(ctx, 500, 334, 280, 38, T.NAVY_DARK, T.GOLD);
    T.text(ctx, 'RANGE 2.1 nm · 5 BALLS', 640, 353, 'bold 18px ' + T.FONT_BODY, T.CREAM, 'center', 'middle');

    T.pill(ctx, 850, 334, 400, 38, T.NAVY_DARK, T.GOLD);
    T.text(ctx, 'SAIL HO! CRIMSON SLOOP · FEN ROOK · 2.1 nm', 1050, 353,
      'bold 17px ' + T.FONT_BODY, T.CREAM, 'center', 'middle');

    // Second sloop, holding fire off the starboard bow. Kept left of the
    // chart (x < 868) so the chart never covers its text.
    T.panel(ctx, 640, 530, 220, 56, T.CREAM, T.INK, 2);
    T.text(ctx, '2ND SLOOP', 750, 550, 'bold 17px ' + T.FONT_BODY, T.INK, 'center', 'middle');
    T.text(ctx, '3.4 nm · HOLDS FIRE', 750, 572, '15px ' + T.FONT_BODY, T.INK, 'center', 'middle');

    T.pill(ctx, 590, 478, 200, 36, T.CREAM, T.INK);
    T.text(ctx, 'RUM SHOT · 271 m', 690, 496, 'bold 17px ' + T.FONT_BODY, T.INK, 'center', 'middle');

    HUD.windPanel(ctx, s, 16, 600, 340, 150, layout);
    HUD.holdCrewPanel(ctx, s, 372, 600, 488, 150, layout, true);
    CHART.drawChart(ctx, 868, 560, 360, 184, s, layout);
    HUD.bottomBar(ctx, s, layout);

    layout.camera = { x: 640, y: 400 };
    layout.ship = { bow: { x: BOW.x, y: BOW.y } };
    layout.arc = { muzzle: { x: BOW.x, y: BOW.y } };
    layout.sailHo = { x: 850, y: 334, w: 400, h: 38, text: 'SAIL HO! CRIMSON SLOOP · FEN ROOK · 2.1 nm' };
    layout.targetRing = { x: TARGET.x, y: TARGET.y, r: 28 };
    layout.sloop2 = { x: 640, y: 530, w: 220, h: 56 };
    layout.headline = { px: 82, text: 'THE WIND BENDS THE SHOT' };
    layout.windLanes = { count: lanes };
    layout.phase = 'sail';
  }

  global.TW_RENDER_SAIL = { draw: draw, BOW: BOW, TARGET: TARGET };
})(window);
