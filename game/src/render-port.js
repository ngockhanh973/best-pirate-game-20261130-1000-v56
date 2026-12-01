// render-port.js — TIDEWRAKE v62: the port phase (shot 2).
// One job: draw the Copperlaw decision shot. Pick 1 of 3 trade cards, each
// a real tradeoff; the tavern talk names where the Crimson Sloop anchors;
// the officers, the sail-on button and the two sloops share the bottom row.
(function (global) {
  'use strict';
  var T = global.TW_THEME;
  var HUD = global.TW_HUD;

  function draw(ctx, s, feel, bg, layout) {
    T.cover(ctx, bg, 0, 0, 1280, 800);
    HUD.topBar(ctx, s, layout);
    HUD.goalPanel(ctx, s, 16, 84, 430, 90, layout);

    // READ THE WIND pill: the veer is called before it happens.
    T.panel(ctx, 470, 88, 280, 60, T.NAVY_DARK, T.GOLD, 2);
    T.text(ctx, 'READ THE WIND 2/3', 610, 108, 'bold 18px ' + T.FONT_BODY, T.CREAM, 'center', 'middle');
    T.text(ctx, 'VEERS → W 18 IN 18 h · CALLED', 610, 132, 'bold 15px ' + T.FONT_BODY, T.GOLD, 'center', 'middle');

    HUD.shipPanel(ctx, s, 830, 84, 434, layout);

    T.headline(ctx, 'COPPERLAW REACH', 640, 245, 84);
    T.headline(ctx, 'COPPERLAW · 2ND OF 6 PORTS · STOCK POWDER BEFORE YOU SAIL',
      640, 300, 24, T.GOLD, T.INK);

    HUD.portCards(ctx, s, 176, 340, 300, 260, layout);

    T.pill(ctx, 176, 620, 928, 40, T.NAVY_DARK, T.GOLD);
    T.text(ctx, "TAVERN TALK — 'CAPT. FEN ROOK ANCHORS AT SALTPIRE' · 'MORROW PAYS 2,200 GOLD FOR HER FLAG'",
      640, 640, 'bold 17px ' + T.FONT_BODY, T.CREAM, 'center', 'middle');

    // Bottom row: officers (widened so TAREK ORLOV clears the SAIL ON
    // pill), SAIL ON, and the two sloops. The sloop line drops the
    // duplicated HULL 100% — the ship panel already shows it.
    HUD.officersStrip(ctx, 176, 668, 440, 60, layout);

    T.pill(ctx, 636, 668, 150, 60, T.GOLD_DARK, T.GOLD);
    T.text(ctx, 'SAIL ON →', 711, 690, 'bold 22px ' + T.FONT_BODY, T.CREAM, 'center', 'middle');
    T.text(ctx, '[Enter]', 711, 712, 'bold 14px ' + T.FONT_BODY, T.CREAM, 'center', 'middle');

    T.panel(ctx, 806, 668, 298, 60, T.CREAM, T.INK, 2);
    T.text(ctx, '2ND SLOOP · 3.4 nm · HOLDS FIRE', 955, 688, 'bold 14px ' + T.FONT_BODY, T.INK, 'center', 'middle');
    T.text(ctx, 'CRIMSON SLOOP · FEN ROOK · AT ANCHOR', 955, 710,
      'bold 13px ' + T.FONT_BODY, T.RED, 'center', 'middle');

    HUD.bottomBar(ctx, s, layout);

    layout.camera = { x: 640, y: 400 };
    layout.readPill = { x: 470, y: 88, w: 280, h: 60, text: 'READ THE WIND 2/3' };
    layout.sloop2 = { x: 806, y: 668, w: 298, h: 60 };
    layout.phase = 'port';
  }

  global.TW_RENDER_PORT = { draw: draw };
})(window);
