// render-port.js — TIDEWRAKE v64: shot 2, the decision. PICK 1 OF 3 at
// Copperlaw: cacao, powder or crew — each with a price, a heel cost and a
// tale. The picked card wears the red border and its tag sits clear below
// the card, never clipped by the border.
(function (global) {
  'use strict';
  function render(ctx, G) {
    var T = G.T, s = G.state, L = G.layout;
    var bg = G.images.port;
    if (bg && bg.complete && bg.naturalWidth) ctx.drawImage(bg, 0, 0, 1280, 800);
    else { ctx.fillStyle = '#3a2c1e'; ctx.fillRect(0, 0, 1280, 800); }
    G.hud.topBar(ctx, T, s, L);
    G.hud.goalPanel(ctx, T, s, L, 'GOAL ▶ STOCK POWDER', 'NOW: POWDER 8/8 STOCKED · NEXT: SAIL');
    T.pill(ctx, 470, 82, 340, 60, '#1b2a4a');
    T.txt(ctx, 'READ THE WIND 2/3', 640, 106, 'bold 18px "Trebuchet MS", sans-serif', '#fff8e8', 'center', 'middle');
    T.txt(ctx, 'VEERS → W 18 IN 18 h · CALLED', 640, 130, 'bold 14px "Trebuchet MS", sans-serif', '#e3c878', 'center', 'middle');
    L.readPill = { text: 'READ THE WIND 2/3 — VEERS → W 18 IN 18 h · CALLED', x: 470, y: 82, w: 340, h: 60 };
    T.panel(ctx, 830, 82, 435, 110);
    T.txt(ctx, 'LANTERNDUSK', 846, 110, 'bold 18px Georgia, serif', '#8b1e2d');
    T.txt(ctx, 'HULL 100% · CACAO 24', 846, 136, 'bold 15px "Trebuchet MS", sans-serif', '#241a12');
    T.txt(ctx, 'POWDER 8 VOLLEYS · SPEED 7.8 kt', 846, 160, 'bold 15px "Trebuchet MS", sans-serif', '#241a12');
    T.txt(ctx, 'MORALE 70% · VICTUALS 8.9 d', 846, 184, 'bold 15px "Trebuchet MS", sans-serif', '#241a12');
    L.shipPanel = { text: 'LANTERNDUSK — HULL 100% · CACAO 24', x: 830, y: 82, w: 435, h: 110 };
    T.headline(ctx, 'COPPERLAW REACH', 640, 265, 88);
    var hw = T.measure(ctx, 'COPPERLAW REACH', '900 88px Georgia, "Times New Roman", serif');
    L.headline = { text: 'COPPERLAW REACH', px: 88, cx: 640, cy: 265, left: Math.round(640 - hw / 2), right: Math.round(640 + hw / 2) };
    T.subhead(ctx, 'COPPERLAW · 2ND OF 6 PORTS · STOCK POWDER BEFORE YOU SAIL', 640, 325, 22);
    var cards = [
      { title: 'CACAO', key: '[1]', a: '+12 crates', b: '−180g', c: 'HEEL 14° → 20°', d: 'SPEED 9.2 → 7.8 kt', tale: 'Cheap cacao — load deep, sell far.' },
      { title: 'POWDER', key: '[2]', a: '+8 kegs', b: '−140g', c: 'RELOAD 3.6s → 2.6s', d: 'HEEL 14° → 17°', tale: 'Dry powder — the guns stay hungry.' },
      { title: 'CREW', key: '[3]', a: '+6 hands', b: '−200g', c: 'RELOAD 3.6s → 3.1s', d: 'SPEED 9.2 → 9.8 kt', tale: 'Six more hands for the guns.' }
    ];
    var xs = [140, 490, 830];
    L.cards = [];
    for (var i = 0; i < 3; i++) {
      var x = xs[i], y = 410, w = 290, h = 210, cd = cards[i];
      var picked = s.picked === cd.title;
      T.panel(ctx, x, y, w, h);
      if (picked) {
        ctx.save(); ctx.strokeStyle = '#8b1e2d'; ctx.lineWidth = 3.5;
        T.rr(ctx, x, y, w, h, 10); ctx.stroke(); ctx.restore();
      }
      T.txt(ctx, cd.title, x + 16, y + 42, 'bold 28px Georgia, serif', '#241a12');
      T.txt(ctx, cd.key, x + w - 16, y + 40, 'bold 16px "Trebuchet MS", sans-serif', '#8b1e2d', 'right');
      T.txt(ctx, cd.a, x + 16, y + 82, 'bold 18px "Trebuchet MS", sans-serif', '#241a12');
      T.txt(ctx, cd.b, x + 16, y + 108, 'bold 18px "Trebuchet MS", sans-serif', '#8b1e2d');
      T.txt(ctx, cd.c, x + 16, y + 142, 'bold 15px "Trebuchet MS", sans-serif', '#241a12');
      T.txt(ctx, cd.d, x + 16, y + 166, 'bold 15px "Trebuchet MS", sans-serif', '#241a12');
      T.txt(ctx, cd.tale, x + w / 2, y + 196, 'italic 14px Georgia, serif', '#4a3b2c', 'center');
      L.cards.push({ title: cd.title, x: x, y: y, w: w, h: h, picked: picked });
    }
    if (s.picked === 'CACAO') {
      T.txt(ctx, '✓ PICKED', 285, 632, 'bold 16px "Trebuchet MS", sans-serif', '#8b1e2d', 'center');
      L.picked = { text: '✓ PICKED', x: 285, y: 632 };
    }
    T.pill(ctx, 140, 652, 1000, 34, '#1b2a4a');
    T.txt(ctx, 'TAVERN TALK — ‘CAPT. FEN ROOK ANCHORS AT SALTPIRE’ · ‘MORROW PAYS 2,200 GOLD FOR HER FLAG’', 640, 669, 'bold 15px "Trebuchet MS", sans-serif', '#fff8e8', 'center', 'middle');
    L.tavern = { text: 'TAVERN TALK — CAPT. FEN ROOK ANCHORS AT SALTPIRE', x: 140, y: 652, w: 1000, h: 34 };
    T.panel(ctx, 140, 700, 380, 56);
    T.txt(ctx, 'OFFICERS', 150, 718, 'bold 12px "Trebuchet MS", sans-serif', '#8b1e2d');
    var offs = [['ILSA KARROW', 'Captain'], ['MAREN VOSS', 'Sail +12%'], ['TAREK ORLOV', 'Guns +14%']];
    var cols = ['#2e6b8a', '#8b1e2d', '#2e6b34'];
    for (var j = 0; j < 3; j++) {
      var ox = 150 + j * 128;
      ctx.save(); ctx.fillStyle = cols[j]; ctx.beginPath(); ctx.arc(ox + 8, 740, 8, 0, 7); ctx.fill(); ctx.restore();
      T.txt(ctx, offs[j][0], ox + 22, 736, 'bold 13px "Trebuchet MS", sans-serif', '#241a12');
      T.txt(ctx, offs[j][1], ox + 22, 752, '11px "Trebuchet MS", sans-serif', '#4a3b2c');
    }
    L.officers = { names: ['ILSA KARROW', 'MAREN VOSS', 'TAREK ORLOV'], x: 140, y: 700, w: 380, h: 56 };
    T.pill(ctx, 540, 700, 200, 56, '#c9a227');
    T.txt(ctx, 'SAIL ON → [Enter]', 640, 728, 'bold 20px "Trebuchet MS", sans-serif', '#241a12', 'center', 'middle');
    L.sailOn = { text: 'SAIL ON → [Enter]', x: 540, y: 700, w: 200, h: 56 };
    T.panel(ctx, 760, 700, 380, 56);
    T.txt(ctx, '2ND SLOOP · 3.4 nm · HOLDS FIRE', 950, 722, 'bold 14px "Trebuchet MS", sans-serif', '#241a12', 'center');
    T.txt(ctx, 'CRIMSON SLOOP · FEN ROOK · AT ANCHOR', 950, 744, 'bold 13px "Trebuchet MS", sans-serif', '#8b1e2d', 'center');
    L.sloop2 = { text: '2ND SLOOP · 3.4 nm · HOLDS FIRE — CRIMSON SLOOP · FEN ROOK · AT ANCHOR', x: 760, y: 700, w: 380, h: 56 };
    G.hud.bottomBar(ctx, T, s, L);
  }
  global.TW_RENDER_PORT = { render: render };
})(window);
