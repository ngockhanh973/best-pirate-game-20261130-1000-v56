// render-tally.js — TIDEWRAKE v64: shot 4, the debrief. The ledger, the
// chart, the gold curve, the grade, and the next voyage. v64: the ledger
// panel is wider and the amounts are set a touch smaller and right-aligned
// inside it — in v63 every amount's last digit was clipped by the panel edge.
(function (global) {
  'use strict';
  function render(ctx, G) {
    var T = G.T, s = G.state, L = G.layout;
    var bg = G.images.tally;
    if (bg && bg.complete && bg.naturalWidth) ctx.drawImage(bg, 0, 0, 1280, 800);
    else { ctx.fillStyle = '#8a5a3a'; ctx.fillRect(0, 0, 1280, 800); }
    G.hud.topBar(ctx, T, s, L);
    T.headline(ctx, 'LEG 2 TALLIED', 640, 170, 88);
    var hw = T.measure(ctx, 'LEG 2 TALLIED', '900 88px Georgia, "Times New Roman", serif');
    L.headline = { text: 'LEG 2 TALLIED', px: 88, cx: 640, cy: 170, left: Math.round(640 - hw / 2), right: Math.round(640 + hw / 2) };
    T.subhead(ctx, 'GOLD 2,860 · GRADE A · 1 PRIZE · 1 SLOOP SUNK · ☆ NEW BEST', 640, 218, 20);
    ctx.save();
    ctx.fillStyle = '#8b1e2d'; ctx.strokeStyle = '#c9a227'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(1150, 170, 55, 0, 7); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#fff8e8'; ctx.font = '900 64px Georgia, serif';
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('A', 1150, 172);
    ctx.restore();
    L.grade = { text: 'A', x: 1150, y: 170, r: 55 };
    // Ledger — wider panel, amounts right-aligned inside with room to spare.
    var lx = 40, ly = 250, lw = 320, lh = 260;
    T.panel(ctx, lx, ly, lw, lh);
    T.txt(ctx, 'LEDGER — LEG 2', lx + 16, ly + 28, 'bold 18px Georgia, serif', '#8b1e2d');
    var rows = [['START', '+1,240'], ['PORT: CACAO', '−180'], ['PRIZE', '+1,400'], ['CARGO SOLD 18 crates', '+640'], ['CREW WAGES 24 hands', '−240']];
    var amtRight = lx + lw - 14;
    for (var i = 0; i < rows.length; i++) {
      var ry = ly + 62 + i * 28;
      T.txt(ctx, rows[i][0], lx + 16, ry, 'bold 17px "Trebuchet MS", sans-serif', '#241a12');
      T.txt(ctx, rows[i][1], amtRight, ry, 'bold 17px "Trebuchet MS", sans-serif', rows[i][1][0] === '−' ? '#8b1e2d' : '#2e6b34', 'right');
    }
    ctx.save(); ctx.strokeStyle = '#241a12'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(lx + 16, ly + 214); ctx.lineTo(lx + lw - 16, ly + 214); ctx.stroke(); ctx.restore();
    T.txt(ctx, 'FINAL', lx + 16, ly + 244, 'bold 18px Georgia, serif', '#8b1e2d');
    T.txt(ctx, '2,860', amtRight, ly + 244, 'bold 18px Georgia, serif', '#8b1e2d', 'right');
    L.ledger = { panelRight: lx + lw, amountRight: amtRight, rows: rows, final: 2860 };
    T.panel(ctx, 385, 250, 425, 260);
    T.txt(ctx, 'CHART — 6 PORTS · F6 · 2 OF 12', 401, 272, 'bold 16px Georgia, serif', '#8b1e2d');
    L.minimap = G.chart.drawMinimap(ctx, T, 385, 250, 425, 260);
    L.goldChart = G.chart.drawGoldChart(ctx, T, 830, 250, 410, 260);
    T.pill(ctx, 130, 528, 700, 36, '#1b2a4a');
    T.txt(ctx, '✓ REACH GULLREST · ✓ DUMP CARGO · ✓ SINK THE SLOOP', 480, 546, 'bold 15px "Trebuchet MS", sans-serif', '#fff8e8', 'center', 'middle');
    L.checklist = { text: '✓ REACH GULLREST · ✓ DUMP CARGO · ✓ SINK THE SLOOP', x: 130, y: 528, w: 700, h: 36 };
    T.pill(ctx, 850, 528, 280, 36, '#c9a227');
    T.txt(ctx, 'READ 3/3 ✓ ALL RIGHT', 990, 546, 'bold 16px "Trebuchet MS", sans-serif', '#241a12', 'center', 'middle');
    L.readPill = { text: 'READ 3/3 ✓ ALL RIGHT', x: 850, y: 528, w: 280, h: 36 };
    T.txt(ctx, 'NEXT VOYAGE — PICK 1 OF 3', 640, 588, 'bold 18px Georgia, serif', '#e3c878', 'center');
    var voyages = [['1 · SAIL NORTH', 'ICE & IVORY'], ['2 · SAIL EAST', 'SPICE & STORM'], ['3 · SAIL SOUTH', 'WRECK & GOLD']];
    var vxs = [130, 490, 850];
    L.voyages = [];
    for (var v = 0; v < 3; v++) {
      T.panel(ctx, vxs[v], 600, 290, 90);
      T.txt(ctx, voyages[v][0], vxs[v] + 145, 636, 'bold 18px Georgia, serif', '#241a12', 'center');
      T.txt(ctx, voyages[v][1], vxs[v] + 145, 664, '14px "Trebuchet MS", sans-serif', '#4a3b2c', 'center');
      L.voyages.push({ title: voyages[v][0], x: vxs[v], y: 600, w: 290, h: 90 });
    }
    T.pill(ctx, 430, 712, 420, 36, '#c9a227');
    T.txt(ctx, 'BEST LEG 2,860 · SAIL LEG 3 → [Enter]', 640, 730, 'bold 16px "Trebuchet MS", sans-serif', '#241a12', 'center', 'middle');
    L.bestLeg = { text: 'BEST LEG 2,860 · SAIL LEG 3 → [Enter]', x: 430, y: 712, w: 420, h: 36 };
    G.hud.bottomBar(ctx, T, s, L);
  }
  global.TW_RENDER_TALLY = { render: render };
})(window);
