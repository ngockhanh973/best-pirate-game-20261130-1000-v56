// render-sail.js — TIDEWRAKE v64: shot 1, the thesis. The ship under sail,
// the wind bending the shot, the enemy on the horizon, the arc on the water.
// v64: the wind is a subtle texture (see wind.js), the subhead is shortened
// so it clears the SAIL HO pill, and the chart sits lower so the WIND LANE
// pill has room above it.
(function (global) {
  'use strict';
  function bg(ctx, G, key, fallback) {
    var im = G.images[key];
    if (im && im.complete && im.naturalWidth) ctx.drawImage(im, 0, 0, 1280, 800);
    else { ctx.fillStyle = fallback; ctx.fillRect(0, 0, 1280, 800); }
  }
  function render(ctx, G) {
    var T = G.T, s = G.state, L = G.layout;
    bg(ctx, G, 'sail', '#1b3a5c');
    // v64: NO wind lanes on the sea (user: they covered the picture). The wind
    // reads through the compass, the READ strip, the bent arc and the pill.
    L.wind = { streaks: 0, subtle: true, dashed: false, numbered: false, removed: true, pill: 'WIND LANE · +2.2 kn' };
    var bow = { x: 367, y: 480 }, target = { x: 1115, y: 465 };
    var balls = G.arc.volleyBalls(G.clock);
    var a = G.arc.drawArc(ctx, bow, target, 40, balls);
    L.ship = { bow: bow }; L.arc = { muzzle: a.muzzle };
    ctx.save();
    ctx.strokeStyle = '#c9a227'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.arc(1115, 465, 75, 0, 7); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(255, 480, 160, 140, 0, 0, 7); ctx.stroke();
    ctx.restore();
    L.targetRing = { x: 1115, y: 465, r: 75 };
    L.youMarker = { text: '▼ YOU · LANTERNDUSK', x: 130, y: 352, w: 190, h: 30 };
    T.pill(ctx, 130, 352, 190, 30, '#c9a227');
    T.txt(ctx, '▼ YOU · LANTERNDUSK', 225, 372, 'bold 14px "Trebuchet MS", sans-serif', '#241a12', 'center', 'middle');
    G.hud.topBar(ctx, T, s, L);
    G.hud.goalPanel(ctx, T, s, L, 'GOAL ▶ SEA LORD 1/6 MORROW', 'NOW: SINK THE SLOOP 0/1 · NEXT: MORROW · 2,200 GOLD');
    G.hud.behaviourPanel(ctx, T, s, L, 'sail');
    T.pill(ctx, 16, 195, 280, 30, '#1b2a4a');
    T.txt(ctx, 'STORM NE · GUSTS 26 KT', 156, 210, 'bold 15px "Trebuchet MS", sans-serif', '#fff8e8', 'center', 'middle');
    T.headline(ctx, 'THE WIND BENDS THE SHOT', 640, 264, 82);
    var hw = T.measure(ctx, 'THE WIND BENDS THE SHOT', '900 82px Georgia, "Times New Roman", serif');
    L.headline = { text: 'THE WIND BENDS THE SHOT', px: 82, cx: 640, cy: 264, left: Math.round(640 - hw / 2), right: Math.round(640 + hw / 2) };
    T.subhead(ctx, 'HEEL 14° · NW 14 · BENDS 7°', 640, 312, 22);
    var sw = T.measure(ctx, 'HEEL 14° · NW 14 · BENDS 7°', 'bold 22px Georgia, serif');
    L.subhead = { text: 'HEEL 14° · NW 14 · BENDS 7°', left: Math.round(640 - sw / 2), right: Math.round(640 + sw / 2), y: 312 };
    T.pill(ctx, 830, 328, 435, 32, '#1b2a4a');
    T.txt(ctx, 'SAIL HO! CRIMSON SLOOP · FEN ROOK · 2.1 nm', 1047, 344, 'bold 15px "Trebuchet MS", sans-serif', '#fff8e8', 'center', 'middle');
    L.sailHo = { text: 'SAIL HO! CRIMSON SLOOP · FEN ROOK · 2.1 nm', x: 830, y: 328, w: 435, h: 32 };
    T.pill(ctx, 475, 368, 330, 36, '#8b1e2d');
    T.txt(ctx, 'RANGE 2.1 nm · 5 BALLS', 640, 386, 'bold 17px "Trebuchet MS", sans-serif', '#fff8e8', 'center', 'middle');
    L.rangePill = { fill: 'red', text: 'RANGE 2.1 nm · 5 BALLS', x: 475, y: 368, w: 330, h: 36 };
    T.pill(ctx, 480, 522, 320, 34, '#f7ead0');
    T.txt(ctx, 'RUM SHOT · 271 m · 5 GUNS', 640, 539, 'bold 15px "Trebuchet MS", sans-serif', '#241a12', 'center', 'middle');
    L.shotPill = { text: 'RUM SHOT · 271 m · 5 GUNS', x: 480, y: 522, w: 320, h: 34 };
    T.pill(ctx, 480, 556, 320, 34, '#f7ead0');
    T.txt(ctx, '2ND SLOOP · 3.4 nm · HOLDS FIRE', 640, 573, 'bold 15px "Trebuchet MS", sans-serif', '#241a12', 'center', 'middle');
    L.sloop2 = { text: '2ND SLOOP · 3.4 nm · HOLDS FIRE', x: 480, y: 556, w: 320, h: 34 };
    T.pill(ctx, 815, 560, 120, 24, '#1b2a4a');
    T.txt(ctx, 'WIND LANE · +2.2 kn', 875, 572, 'bold 12px "Trebuchet MS", sans-serif', '#fff8e8', 'center', 'middle');
    L.windLanePill = { text: 'WIND LANE · +2.2 kn', x: 815, y: 560, w: 120, h: 24 };
    G.hud.windPanel(ctx, T, s, L, G.wind);
    G.hud.ammoTable(ctx, T, s, L);
    T.panel(ctx, 700, 592, 560, 173);
    T.txt(ctx, 'CHART — 6 PORTS · F6 · 2 OF 12', 716, 614, 'bold 16px Georgia, serif', '#8b1e2d');
    L.minimap = G.chart.drawMinimap(ctx, T, 700, 592, 560, 173);
    G.hud.bottomBar(ctx, T, s, L);
  }
  global.TW_RENDER_SAIL = { render: render, bg: bg };
})(window);
