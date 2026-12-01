// render-tally.js — TIDEWRAKE v62: the tally phase (shot 4).
// One job: draw the leg debrief. The ledger adds to 2,860, the gold chart
// climbs sail → port → battle → tally, the grade is a big A, and the next
// voyage is pick 1 of 3. The painted dusk sea comes from bg-tally.jpg.
(function (global) {
  'use strict';
  var T = global.TW_THEME;
  var ST = global.TW_STATE;
  var HUD = global.TW_HUD;
  var CHART = global.TW_CHART;

  function draw(ctx, s, feel, bg, layout) {
    T.cover(ctx, bg, 0, 0, 1280, 800);
    HUD.topBar(ctx, s, layout);

    T.headline(ctx, 'LEG 2 TALLIED', 640, 190, 84);
    ctx.save();
    ctx.fillStyle = T.RED;
    ctx.beginPath();
    ctx.arc(1120, 190, 55, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = T.GOLD;
    ctx.lineWidth = 4;
    ctx.stroke();
    ctx.fillStyle = T.CREAM;
    ctx.font = '900 64px ' + T.FONT_HEAD;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('A', 1120, 192);
    ctx.restore();
    T.headline(ctx, 'GOLD 2,860 · GRADE A · 1 PRIZE · 1 SLOOP SUNK · ☆ NEW BEST',
      640, 245, 24, T.GOLD, T.INK);

    HUD.ledgerPanel(ctx, 40, 280, 360, 270, layout);
    CHART.drawChart(ctx, 420, 280, 400, 270, s, layout);
    HUD.goldChartPanel(ctx, 840, 280, 400, 270, layout);

    T.pill(ctx, 200, 568, 640, 38, T.NAVY_DARK, T.GOLD);
    T.text(ctx, '✓ REACH GULLREST · ✓ DUMP CARGO · ✓ SINK THE SLOOP', 520, 587,
      'bold 18px ' + T.FONT_BODY, T.CREAM, 'center', 'middle');
    T.pill(ctx, 860, 568, 240, 38, T.GOLD_DARK, T.GOLD);
    T.text(ctx, 'READ 3/3 ✓ ALL RIGHT', 980, 587, 'bold 17px ' + T.FONT_BODY, T.CREAM, 'center', 'middle');

    T.text(ctx, 'NEXT VOYAGE — PICK 1 OF 3', 640, 632, 'bold 24px ' + T.FONT_HEAD, T.GOLD, 'center', 'middle');

    var i;
    for (i = 0; i < ST.NEXT_VOYAGE.length; i++) {
      var v = ST.NEXT_VOYAGE[i];
      var cx = 176 + i * 314;
      T.panel(ctx, cx, 652, 300, 52, T.CREAM, T.INK, 2);
      T.text(ctx, v.n + ' · ' + v.dir, cx + 150, 670, 'bold 18px ' + T.FONT_BODY, T.INK, 'center', 'middle');
      T.text(ctx, v.what, cx + 150, 692, '15px ' + T.FONT_BODY, T.INK, 'center', 'middle');
    }

    T.pill(ctx, 460, 714, 360, 36, T.GOLD_DARK, T.GOLD);
    T.text(ctx, 'BEST LEG 2,860 · SAIL LEG 3 → [Enter]', 640, 732,
      'bold 16px ' + T.FONT_BODY, T.CREAM, 'center', 'middle');

    HUD.bottomBar(ctx, s, layout);

    layout.camera = { x: 640, y: 400 };
    layout.grade = { x: 1120, y: 190, r: 55, text: 'A' };
    layout.phase = 'tally';
  }

  global.TW_RENDER_TALLY = { draw: draw };
})(window);
