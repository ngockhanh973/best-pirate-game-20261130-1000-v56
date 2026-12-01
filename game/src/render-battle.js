// render-battle.js — TIDEWRAKE v64: shot 3, the climax. DUMP CARGO: six crates
// overboard, heel 20° to 9°, and the shot finds her — 127 damage, hull 42%,
// fleeing. v64: the behaviour panel is narrower (280) with a shortened
// BROADSIDE line, so the headline's D is no longer clipped by it; the
// subhead is shortened and centred in the gap between the panel and the
// CRIMSON pill instead of hiding behind them.
(function (global) {
  'use strict';
  function render(ctx, G) {
    var T = G.T, s = G.state, L = G.layout;
    var bg = G.images.battle;
    if (bg && bg.complete && bg.naturalWidth) ctx.drawImage(bg, 0, 0, 1280, 800);
    else { ctx.fillStyle = '#2c2118'; ctx.fillRect(0, 0, 1280, 800); }
    // v64: NO wind lanes on the sea (user: they covered the picture). The wind
    // reads through the compass, the READ strip, the bent arc and the pill.
    L.wind = { streaks: 0, subtle: true, dashed: false, numbered: false, removed: true, pill: 'WIND LANE · +2.2 kn' };
    var bow = { x: 367, y: 507 }, target = { x: 1115, y: 465 };
    var balls = G.arc.volleyBalls(G.clock);
    var a = G.arc.drawArc(ctx, bow, target, 40, balls);
    L.ship = { bow: bow }; L.arc = { muzzle: a.muzzle };
    ctx.save();
    ctx.strokeStyle = '#c9a227'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.arc(1115, 465, 75, 0, 7); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(255, 507, 160, 140, 0, 0, 7); ctx.stroke();
    ctx.restore();
    L.targetRing = { x: 1115, y: 465, r: 75 };
    L.youMarker = { text: '▼ YOU · LANTERNDUSK', x: 130, y: 375, w: 190, h: 30 };
    T.pill(ctx, 130, 375, 190, 30, '#c9a227');
    T.txt(ctx, '▼ YOU · LANTERNDUSK', 225, 390, 'bold 14px "Trebuchet MS", sans-serif', '#241a12', 'center', 'middle');
    G.hud.topBar(ctx, T, s, L);
    // No goal panel in battle: the behaviour panel owns the top-left, and the
    // goal (sloop sunk, prize banked) already reads in the top bar + ship panel.
    G.hud.behaviourPanel(ctx, T, s, L, 'battle');
    T.panel(ctx, 830, 82, 435, 130);
    T.txt(ctx, 'LANTERNDUSK', 846, 110, 'bold 18px Georgia, serif', '#8b1e2d');
    T.txt(ctx, 'HULL 31% · RELOAD +0.5s', 846, 136, 'bold 15px "Trebuchet MS", sans-serif', '#241a12');
    T.txt(ctx, 'CACAO 18', 846, 160, 'bold 15px "Trebuchet MS", sans-serif', '#241a12');
    T.txt(ctx, 'POWDER 6 VOLLEYS', 846, 184, 'bold 15px "Trebuchet MS", sans-serif', '#241a12');
    T.txt(ctx, 'SPEED 8.4 kt · WAS 7.8', 846, 208, 'bold 15px "Trebuchet MS", sans-serif', '#241a12');
    L.shipPanel = { text: 'LANTERNDUSK — HULL 31% · CACAO 18 · POWDER 6', x: 830, y: 82, w: 435, h: 130 };
    T.headline(ctx, 'DUMP CARGO', 655, 270, 80);
    var hw = T.measure(ctx, 'DUMP CARGO', '900 80px Georgia, "Times New Roman", serif');
    L.headline = { text: 'DUMP CARGO', px: 80, cx: 655, cy: 270, left: Math.round(655 - hw / 2), right: Math.round(655 + hw / 2) };
    T.subhead(ctx, 'HEEL 20°→9° · SHOT FINDS HER', 578, 330, 22);
    var sw = T.measure(ctx, 'HEEL 20°→9° · SHOT FINDS HER', 'bold 22px Georgia, serif');
    L.subhead = { text: 'HEEL 20°→9° · SHOT FINDS HER', left: Math.round(578 - sw / 2), right: Math.round(578 + sw / 2), y: 330 };
    T.pill(ctx, 855, 325, 410, 36, '#1b2a4a');
    T.txt(ctx, 'CRIMSON SLOOP · HULL 42% · FLEEING', 1060, 343, 'bold 15px "Trebuchet MS", sans-serif', '#fff8e8', 'center', 'middle');
    L.crimson = { text: 'CRIMSON SLOOP · HULL 42% · FLEEING', x: 855, y: 325, w: 410, h: 36 };
    T.pill(ctx, 470, 358, 340, 36, '#8b1e2d');
    T.txt(ctx, 'BEFORE — HEEL 20° · WIDE', 640, 376, 'bold 16px "Trebuchet MS", sans-serif', '#fff8e8', 'center', 'middle');
    T.pill(ctx, 400, 396, 480, 36, '#2e6b34');
    T.txt(ctx, 'AFTER DUMP — 6 CRATES OVERBOARD · HEEL 9° · ON TARGET', 640, 414, 'bold 16px "Trebuchet MS", sans-serif', '#fff8e8', 'center', 'middle');
    L.afterDump = { text: 'AFTER DUMP — 6 CRATES OVERBOARD · HEEL 9° · ON TARGET', x: 400, y: 396, w: 480, h: 36 };
    T.outlineTxt(ctx, '−29 ×2', 850, 470, 'bold 28px "Trebuchet MS", sans-serif', '#d83232', '#241a12', 5);
    T.outlineTxt(ctx, '−69', 850, 540, 'bold 28px "Trebuchet MS", sans-serif', '#d83232', '#241a12', 5);
    L.minus69 = { x: 850, y: 540 };
    L.minus29 = { x: 850, y: 470 };
    T.pill(ctx, 480, 556, 320, 34, '#f7ead0');
    T.txt(ctx, 'RUM SHOT · 271 m · 5 GUNS', 640, 573, 'bold 15px "Trebuchet MS", sans-serif', '#241a12', 'center', 'middle');
    L.shotPill = { text: 'RUM SHOT · 271 m · 5 GUNS', x: 480, y: 556, w: 320, h: 34 };
    T.pill(ctx, 815, 560, 120, 24, '#1b2a4a');
    T.txt(ctx, 'WIND LANE · +2.2 kn', 875, 572, 'bold 12px "Trebuchet MS", sans-serif', '#fff8e8', 'center', 'middle');
    L.windLanePill = { text: 'WIND LANE · +2.2 kn', x: 815, y: 560, w: 120, h: 24 };
    var vw = T.measure(ctx, 'VOLLEY 127 DMG · HULL 93/220', 'bold 20px "Trebuchet MS", sans-serif');
    T.outlineTxt(ctx, 'VOLLEY 127 DMG · HULL 93/220', 1264 - vw / 2, 652, 'bold 20px "Trebuchet MS", sans-serif', '#fff8e8', '#241a12', 5);
    L.volleyLine = { text: 'VOLLEY 127 DMG · HULL 93/220', right: 1264, y: 652 };
    T.pill(ctx, 760, 700, 160, 44, '#c9a227');
    T.txt(ctx, '✓ GRAPPLE', 840, 728, 'bold 18px "Trebuchet MS", sans-serif', '#241a12', 'center', 'middle');
    T.pill(ctx, 935, 700, 120, 44, '#1b2a4a');
    T.txt(ctx, 'FIRE', 995, 728, 'bold 18px "Trebuchet MS", sans-serif', '#fff8e8', 'center', 'middle');
    T.pill(ctx, 1070, 700, 175, 44, '#1b2a4a');
    T.txt(ctx, 'LET GO', 1157, 728, 'bold 18px "Trebuchet MS", sans-serif', '#fff8e8', 'center', 'middle');
    L.board = { grapple: { x: 760, y: 700, w: 160, h: 44 }, fire: { x: 935, y: 700, w: 120, h: 44 }, letgo: { x: 1070, y: 700, w: 175, h: 44 } };
    if (s.boarded) {
      var label = s.boarded === 'grapple' ? '✓ GRAPPLED' : s.boarded === 'fire' ? '✓ FIRED' : '✓ LET GO';
      T.pill(ctx, 915, 660, 180, 30, '#c9a227');
      T.txt(ctx, label, 1005, 675, 'bold 15px "Trebuchet MS", sans-serif', '#241a12', 'center', 'middle');
      L.boarded = { text: label, x: 915, y: 660, w: 180, h: 30 };
    }
    G.hud.windPanel(ctx, T, s, L, G.wind);
    G.hud.ammoTable(ctx, T, s, L);
    G.hud.bottomBar(ctx, T, s, L);
  }
  global.TW_RENDER_BATTLE = { render: render };
})(window);
