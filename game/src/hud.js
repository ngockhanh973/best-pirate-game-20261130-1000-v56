// hud.js — TIDEWRAKE v64: the HUD. Top bar (depth counts), bottom bar
// (ballast/heel/wind/gold/hull), wind compass + READ strip, ammo table, goal
// panel, behaviour panel, and the pills. One panel = one job. The behaviour
// panel sizes itself to its content (v64 fix: in v63 the last stage line
// spilled 2px past the panel's bottom edge).
(function (global) {
  'use strict';
  function fmt(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ','); }
  function topBar(ctx, T, s, L) {
    var l1 = 'DAY ' + s.day + '/10 · LEG ' + s.leg + ' · PORTS ' + s.ports + '/6 · QUESTS ' + s.quests + '/9 · SEA LORDS ' + s.seaLords + '/6 · ISLES ' + s.isles + '/12';
    var l2 = 'CAPTAINS ' + s.captains + '/18 · COMMISSIONS ' + s.commissions + '/72 · TREASURES ' + s.treasures + '/12 · MAP ' + s.map + '/3 · PRIZES ' + s.prizes + ' · KILLS ' + s.kills;
    T.panel(ctx, 14, 10, 1252, 62);
    T.txt(ctx, l1, 640, 30, 'bold 17px "Trebuchet MS", sans-serif', '#241a12', 'center');
    T.txt(ctx, l2, 640, 54, 'bold 17px "Trebuchet MS", sans-serif', '#241a12', 'center');
    L.topBar = { text: l1 + ' ' + l2, x: 14, y: 10, w: 1252, h: 62 };
  }
  function bottomBar(ctx, T, s, L) {
    var t = 'BALLAST ' + s.ballast + 't · HEEL ' + s.heel + '° · WIND ' + s.wind + ' · GOLD ' + fmt(s.gold) + ' · HULL ' + s.hull + '%  —  WASD HELM · SPACE FIRE · C DUMP · 1/2/3 BOARD';
    T.panel(ctx, 14, 772, 1252, 20);
    T.txt(ctx, t, 640, 787, 'bold 14px "Trebuchet MS", sans-serif', '#241a12', 'center');
    L.bottomBar = { text: t, x: 14, y: 772, w: 1252, h: 20 };
  }
  // Wind compass (bottom-left) + READ strip pinned below the compass dial.
  // The strip's top sits at/below the dial's bottom edge, never over it.
  function windPanel(ctx, T, s, L, W) {
    var x = 14, y = 600, w = 306, h = 164;
    T.panel(ctx, x, y, w, h);
    var cx = 58, top = 620, r = 40, cy = top + r;
    ctx.save();
    ctx.fillStyle = '#1b2a4a'; ctx.strokeStyle = '#c9a227'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.arc(cx, cy, r, 0, 7); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#fff8e8'; ctx.font = 'bold 13px "Trebuchet MS", sans-serif';
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText('N', cx, top + 10); ctx.fillText('S', cx, top + 2 * r - 10);
    ctx.fillText('W', cx - r + 10, cy); ctx.fillText('E', cx + r - 10, cy);
    ctx.strokeStyle = '#e8b73c'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + 16, cy - 24); ctx.stroke();
    ctx.restore();
    var isBattle = s.phase === 'battle' || s.phase === 'tally';
    var windLabel = 'WIND ' + s.wind;
    var point = W.pointOfSail(s.wind) + ' · ' + s.speed.toFixed(1) + ' kn';
    T.txt(ctx, windLabel, 112, 640, 'bold 20px "Trebuchet MS", sans-serif', '#241a12');
    T.txt(ctx, point, 112, 664, '15px "Trebuchet MS", sans-serif', '#4a3b2c');
    T.txt(ctx, 'LANE +2.2 kn', 112, 686, 'bold 15px "Trebuchet MS", sans-serif', '#2e6b34');
    T.txt(ctx, isBattle ? 'VEERED AS CALLED' : 'VEERS IN 18 h', 112, 708, 'bold 15px "Trebuchet MS", sans-serif', '#8b1e2d');
    var stripY = top + 2 * r + 10; // 710: clear of the dial (bottom 700)
    T.pill(ctx, x + 10, stripY, w - 20, 30, '#efe0bd');
    // 13px: the battle line ("READ 3/3 ✓ — W 18 AS CALLED · BENDS 5°") is the
    // longest and just fits the strip at 13px; at 14px it touched both edges.
    T.txt(ctx, W.readLine(s), x + w / 2, stripY + 20, 'bold 13px "Trebuchet MS", sans-serif', '#8b1e2d', 'center', 'middle');
    L.compass = { x: cx, y: top, r: r };
    L.readStrip = { x: x + 10, y: stripY, w: w - 20, h: 30 };
  }
  // Ammo table (bottom-centre): 4 priced rows, crew, morale.
  function ammoTable(ctx, T, s, L) {
    var x = 340, y = 600, w = 350, h = 164;
    T.panel(ctx, x, y, w, h);
    var head = '5 BALLS / VOLLEY · RELOAD ' + s.reload.toFixed(1) + 's · POWDER ' + s.powderVolleys;
    T.txt(ctx, head, x + w / 2, 622, 'bold 15px "Trebuchet MS", sans-serif', '#241a12', 'center');
    var rows = ['BALL 20 · 2g PLAIN SHOT', 'RUM 6 · 14g BURNING SHOT', 'CHAIN 8 · 11g CHAIN SHOT', 'GRAPE 4 · 19g SMOKE SHOT'];
    var rf = 'bold 13px "Trebuchet MS", sans-serif';
    // One column, one row per line: the 2x2 grid overlapped (the font runs
    // wider than the column), so each ammo gets its own line.
    for (var ri = 0; ri < rows.length; ri++) {
      T.txt(ctx, rows[ri], x + 14, 646 + ri * 20, rf, ri % 2 === 1 ? '#8b1e2d' : '#241a12');
    }
    T.txt(ctx, 'CREW 24 — SAILS 8 · GUNS 10 · REPAIR 6', x + w / 2, 730, 'bold 13px "Trebuchet MS", sans-serif', '#241a12', 'center');
    T.txt(ctx, 'MORALE 70% · VICTUALS 8.9 d · BERTHS 30', x + w / 2, 752, '13px "Trebuchet MS", sans-serif', '#4a3b2c', 'center');
    L.ammoTable = { rows: rows, x: x, y: y, w: w, h: h };
  }
  function goalPanel(ctx, T, s, L, title, now) {
    var x = 14, y = 82, w = 380, h = 88;
    T.panel(ctx, x, y, w, h);
    T.txt(ctx, title, x + 14, y + 26, 'bold 17px Georgia, serif', '#241a12');
    T.txt(ctx, now, x + 14, y + 50, '13px "Trebuchet MS", sans-serif', '#4a3b2c');
    ctx.save();
    ctx.fillStyle = '#d8c49a'; T.rr(ctx, x + 14, y + 60, w - 28, 10, 5); ctx.fill();
    ctx.fillStyle = '#c9a227'; T.rr(ctx, x + 14, y + 60, (w - 28) * s.quests / 9, 10, 5); ctx.fill();
    ctx.restore();
    T.txt(ctx, 'QUESTS ' + s.quests + '/9', x + 14, y + 82, 'bold 12px "Trebuchet MS", sans-serif', '#4a3b2c');
    L.goal = { title: title, now: now, x: x, y: y, w: w, h: h };
  }
  // Behaviour panel. Height is computed from its lines, so the last line
  // can never spill past the bottom edge (the v63 2px overflow).
  function behaviourPanel(ctx, T, s, L, mode) {
    var stages = ['CLOSES INSIDE 5.0 NM', 'ATTACKS INSIDE 2.5 NM', 'BROADSIDE <1.0 NM · UP TO 96 DMG', 'FLEES BELOW 50% HULL'];
    var extra = mode === 'battle' ? ['ENEMY HULL 42% · FLEEING'] : [];
    var lines = stages.concat(extra);
    var title = mode === 'battle' ? 'ENEMY BEHAVIOUR — FEN ROOK' : 'ENEMY BEHAVIOUR — CAPT. FEN ROOK';
    var fontPx = mode === 'battle' ? 14 : 15;
    var lineH = mode === 'battle' ? 19 : 20;
    var titleH = 28, pad = 12;
    var h = titleH + lines.length * lineH + pad;
    var x = mode === 'battle' ? 16 : 775;
    var w = mode === 'battle' ? 280 : 490;
    var y = 82;
    T.panel(ctx, x, y, w, h);
    T.txt(ctx, title, x + 12, y + 22, 'bold ' + (fontPx + 1) + 'px Georgia, serif', '#8b1e2d');
    for (var i = 0; i < lines.length; i++) {
      var col = i === lines.length - 1 && mode === 'battle' ? '#8b1e2d' : '#241a12';
      T.txt(ctx, lines[i], x + 12, y + titleH + i * lineH + 14, 'bold ' + fontPx + 'px "Trebuchet MS", sans-serif', col);
    }
    var lastBottom = y + titleH + (lines.length - 1) * lineH + 14 + 6;
    L.behaviour = { lines: 4, panel: { x: x, y: y, w: w, h: h }, lastLineBottom: lastBottom, title: title };
  }
  global.TW_HUD = { fmt: fmt, topBar: topBar, bottomBar: bottomBar, windPanel: windPanel, ammoTable: ammoTable, goalPanel: goalPanel, behaviourPanel: behaviourPanel };
})(window);
