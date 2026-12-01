// hud.js — TIDEWRAKE v62: the shared HUD.
// One job: top bar, bottom bar and every panel the four phases reuse.
// v62 fixes: the READ line is its own strip below the compass (v61 let the
// compass sit on it); the hold is a priced ammo table; the crew line carries
// morale and victuals; the behaviour panel names Capt. Fen Rook and lists
// four stages; the top bar counts commissions, treasures and map pieces.
(function (global) {
  'use strict';
  var T = global.TW_THEME;
  var ST = global.TW_STATE;
  var W = global.TW_WIND;

  function fmt(n) { return n.toLocaleString('en-US'); }

  function topBar(ctx, s, layout) {
    var x = 16, y = 10, w = 1248, h = 64;
    T.panel(ctx, x, y, w, h, T.CREAM, T.INK, 2);
    var l1 = 'DAY ' + s.day + '/' + s.dayTotal + ' · LEG ' + s.leg +
      ' · PORTS ' + s.ports + '/' + s.portsTotal +
      ' · QUESTS ' + s.quests + '/' + s.questTotal +
      ' · SEA LORDS ' + s.seaLord + '/' + s.seaLordTotal +
      ' · ISLES ' + s.isles + '/' + s.isleTotal;
    var l2 = 'CAPTAINS ' + s.captains + '/' + s.captainTotal +
      ' · COMMISSIONS ' + s.commissionsDone + '/' + s.commissionsTotal +
      ' · TREASURES ' + s.treasures + '/' + s.treasureTotal +
      ' · MAP ' + s.mapPieces + '/' + s.mapTotal +
      ' · PRIZES ' + s.prizes + ' · KILLS ' + s.kills;
    T.text(ctx, l1, 640, y + 22, 'bold 20px ' + T.FONT_BODY, T.INK, 'center', 'middle');
    T.text(ctx, l2, 640, y + 46, 'bold 20px ' + T.FONT_BODY, T.INK, 'center', 'middle');
    if (layout) layout.topBar = { x: x, y: y, w: w, h: h, text: l1 + ' ' + l2 };
  }

  function bottomBar(ctx, s, layout) {
    var x = 16, y = 756, w = 1248, h = 34;
    T.panel(ctx, x, y, w, h, T.CREAM, T.INK, 2);
    var txt = 'BALLAST ' + s.ballast + 't · HEEL ' + s.heel + '° · WIND ' + s.wind +
      ' · GOLD ' + fmt(s.gold) + ' · HULL ' + s.hull + '%' +
      '   —   WASD HELM · SPACE FIRE · C DUMP · 1/2/3 BOARD';
    T.text(ctx, txt, 640, y + 17, 'bold 19px ' + T.FONT_BODY, T.INK, 'center', 'middle');
    if (layout) layout.bottomBar = { x: x, y: y, w: w, h: h, text: txt };
  }

  function goalPanel(ctx, s, x, y, w, h, layout) {
    T.panel(ctx, x, y, w, h, T.CREAM, T.INK, 2);
    var goal, now;
    if (s.phase === 'port') {
      goal = 'STOCK POWDER';
      now = 'NOW: POWDER 8/8 STOCKED · NEXT: SAIL';
    } else if (s.phase === 'battle' || s.phase === 'tally') {
      goal = 'SEA LORD 1/6 MORROW';
      now = 'NOW: SLOOP SUNK 1/1 · PRIZE 1,400 GOLD BANKED';
    } else {
      goal = 'SEA LORD 1/6 MORROW';
      now = 'NOW: SINK THE SLOOP 0/1 · NEXT: MORROW · 2,200 GOLD';
    }
    T.text(ctx, 'GOAL ▶ ' + goal, x + 14, y + 18, 'bold 20px ' + T.FONT_BODY, T.INK, 'left', 'middle');
    T.text(ctx, now, x + 14, y + 42, '16px ' + T.FONT_BODY, T.INK, 'left', 'middle');
    T.bar(ctx, x + 14, y + 58, w - 28, 8, s.quests / s.questTotal, T.GOLD_DARK);
    T.text(ctx, 'QUESTS ' + s.quests + '/' + s.questTotal, x + 14, y + 74,
      'bold 13px ' + T.FONT_BODY, T.INK, 'left', 'middle');
    if (layout) layout.goal = { x: x, y: y, w: w, h: h };
  }

  // Behaviour panel. opts: title, fontPx, showStatus. The sail shot hides
  // the status line (the SAIL HO pill already carries range + closing) so
  // the panel ends clear of the headline; the battle shot keeps it.
  function behaviourPanel(ctx, s, x, y, w, layout, opts) {
    opts = opts || {};
    var title = opts.title || 'ENEMY BEHAVIOUR';
    var fontPx = opts.fontPx || 16;
    var showStatus = opts.showStatus !== false;
    var lines = ST.ENEMY.behaviour;
    var h = 34 + lines.length * 22 + (showStatus ? 28 : 6);
    T.panel(ctx, x, y, w, h, T.CREAM, T.INK, 2);
    T.text(ctx, title, x + 12, y + 18,
      'bold ' + fontPx + 'px ' + T.FONT_BODY, T.RED, 'left', 'middle');
    var i;
    for (i = 0; i < lines.length; i++) {
      T.text(ctx, lines[i], x + 12, y + 42 + i * 22, 'bold ' + fontPx + 'px ' + T.FONT_BODY, T.INK, 'left', 'middle');
    }
    var status = s.phase === 'battle' || s.phase === 'tally'
      ? 'ENEMY HULL 42% · FLEEING'
      : 'CRIMSON SLOOP · 2.1 nm · CLOSING';
    if (showStatus) {
      T.text(ctx, status, x + 12, y + 42 + lines.length * 22 + 8,
        'bold ' + fontPx + 'px ' + T.FONT_BODY, T.RED, 'left', 'middle');
    }
    if (layout) layout.behaviour = { x: x, y: y, w: w, h: h, lines: lines.length, status: status };
    return h;
  }

  // Wind panel: compass left, wind text right, and the READ line on its own
  // full-width strip underneath — never under the compass (v61 overlap).
  function windPanel(ctx, s, x, y, w, h, layout) {
    T.panel(ctx, x, y, w, h, T.CREAM, T.INK, 2);
    var cy = y + 52;
    T.compassRose(ctx, x + 52, cy, 38, W.needleDeg(s.windPoint));
    var tx = x + 104;
    T.text(ctx, 'WIND ' + s.wind, tx, y + 24, 'bold 22px ' + T.FONT_BODY, T.INK, 'left', 'middle');
    var sail = W.pointOfSail(s.wind);
    T.text(ctx, sail + ' · ' + s.speed.toFixed(1) + ' kn', tx, y + 50,
      '17px ' + T.FONT_BODY, T.INK, 'left', 'middle');
    T.text(ctx, 'LANE +' + W.LANE_KT.toFixed(1) + ' kn', tx, y + 74,
      'bold 16px ' + T.FONT_BODY, T.TEAL, 'left', 'middle');
    var veer = s.phase === 'battle' || s.phase === 'tally' ? 'VEERED AS CALLED' : 'VEERS IN 18 h';
    T.text(ctx, veer, tx, y + 98, 'bold 16px ' + T.FONT_BODY, T.RED, 'left', 'middle');
    var stripY = y + h - 30;
    ctx.save();
    ctx.fillStyle = 'rgba(163,22,33,0.10)';
    ctx.fillRect(x + 8, stripY, w - 16, 24);
    ctx.restore();
    T.text(ctx, W.readLine(s), x + w / 2, stripY + 12, 'bold 14px ' + T.FONT_BODY, T.RED, 'center', 'middle');
    if (layout) {
      layout.windPanel = { x: x, y: y, w: w, h: h };
      layout.compass = { x: x + 52 - 38, y: cy - 38, r: 38 };
      layout.readStrip = { x: x + 8, y: stripY, w: w - 16, h: 24, text: W.readLine(s) };
    }
  }

  // Hold and crew: the volley line, a priced 2x2 ammo table, the crew line.
  // showMorale (sail) splits the crew into two lines — roles, then morale
  // / victuals / berths. Battle keeps one crew line so the boarding
  // buttons fit underneath.
  function holdCrewPanel(ctx, s, x, y, w, h, layout, showMorale) {
    T.panel(ctx, x, y, w, h, T.CREAM, T.INK, 2);
    T.text(ctx, '5 BALLS / VOLLEY · RELOAD ' + s.reload.toFixed(1) + 's · POWDER ' + s.powderVolleys + ' VOLLEYS',
      x + w / 2, y + Math.round(h * 0.15), 'bold 17px ' + T.FONT_BODY, T.INK, 'center', 'middle');
    var rows = [];
    var i;
    for (i = 0; i < ST.AMMO.length; i++) {
      var a = ST.AMMO[i];
      var col = i % 2, row = (i / 2) | 0;
      var cx = x + 14 + col * (w / 2);
      var cy = y + Math.round(h * 0.38) + row * Math.round(h * 0.20);
      var label = a.key + ' ' + a.count + ' · ' + a.cost + 'g ' + a.shot;
      T.text(ctx, label, cx, cy, 'bold 16px ' + T.FONT_BODY, i === 1 ? T.RED : T.INK, 'left', 'middle');
      rows.push(label);
    }
    if (showMorale === false) {
      T.text(ctx, 'CREW ' + s.crew.total + ' — SAILS ' + s.crew.sails + ' · GUNS ' + s.crew.guns +
        ' · REPAIR ' + s.crew.repair + ' · MORALE ' + s.crew.morale + '%',
        x + w / 2, y + h - 18, 'bold 16px ' + T.FONT_BODY, T.INK, 'center', 'middle');
    } else {
      T.text(ctx, 'CREW ' + s.crew.total + ' — SAILS ' + s.crew.sails + ' · GUNS ' + s.crew.guns +
        ' · REPAIR ' + s.crew.repair,
        x + w / 2, y + Math.round(h * 0.78), 'bold 16px ' + T.FONT_BODY, T.INK, 'center', 'middle');
      T.text(ctx, 'MORALE ' + s.crew.morale + '% · VICTUALS ' + s.crew.victuals.toFixed(1) +
        ' d · BERTHS ' + s.crew.berths,
        x + w / 2, y + h - 12, 'bold 16px ' + T.FONT_BODY, T.INK, 'center', 'middle');
    }
    if (layout) layout.ammoTable = { x: x, y: y, w: w, h: h, rows: rows };
  }

  function shipPanel(ctx, s, x, y, w, layout) {
    var lines;
    if (s.phase === 'port') {
      lines = ['HULL 100% · CACAO 24', 'POWDER 8 VOLLEYS · SPEED 7.8 kt', 'MORALE 70% · VICTUALS 8.9 d'];
    } else {
      lines = ['HULL 31% · RELOAD +0.5s', 'CACAO 18', 'POWDER 6 VOLLEYS', 'SPEED 8.4 kt · WAS 7.8'];
    }
    var h = 34 + lines.length * 24 + 10;
    T.panel(ctx, x, y, w, h, T.CREAM, T.INK, 2);
    T.text(ctx, 'LANTERNDUSK', x + 12, y + 20, 'bold 18px ' + T.FONT_BODY, T.RED, 'left', 'middle');
    var i;
    for (i = 0; i < lines.length; i++) {
      T.text(ctx, lines[i], x + 12, y + 44 + i * 24, 'bold 16px ' + T.FONT_BODY, T.INK, 'left', 'middle');
    }
    if (layout) layout.shipPanel = { x: x, y: y, w: w, h: h };
    return h;
  }

  function officersStrip(ctx, x, y, w, h, layout) {
    T.panel(ctx, x, y, w, h, T.CREAM, T.INK, 2);
    T.text(ctx, 'OFFICERS', x + 12, y + 16, 'bold 14px ' + T.FONT_BODY, T.RED, 'left', 'middle');
    var cols = [T.NAVY, T.RED, T.TEAL];
    var i;
    for (i = 0; i < ST.OFFICERS.length; i++) {
      var o = ST.OFFICERS[i];
      var ox = x + 12 + i * 130;
      ctx.save();
      ctx.fillStyle = cols[i];
      ctx.beginPath();
      ctx.arc(ox + 14, y + 38, 14, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = T.CREAM;
      ctx.beginPath();
      ctx.arc(ox + 9, y + 35, 2.5, 0, Math.PI * 2);
      ctx.arc(ox + 19, y + 35, 2.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = T.CREAM;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(ox + 14, y + 38, 6.5, 0.15 * Math.PI, 0.85 * Math.PI);
      ctx.stroke();
      ctx.restore();
      T.text(ctx, o.name, ox + 34, y + 32, 'bold 13px ' + T.FONT_BODY, T.INK, 'left', 'middle');
      T.text(ctx, o.role, ox + 34, y + 52, '12px ' + T.FONT_BODY, T.INK, 'left', 'middle');
    }
    if (layout) layout.officers = { x: x, y: y, w: w, h: h };
  }

  function portCards(ctx, s, x, y, w, h, layout) {
    var cards = [];
    var i;
    for (i = 0; i < ST.PORT_CARDS.length; i++) {
      var c = ST.PORT_CARDS[i];
      var cx = x + i * (w + 14);
      var picked = s.picked === c.key;
      T.panel(ctx, cx, y, w, h, T.CREAM, picked ? T.RED : T.INK, picked ? 4 : 2);
      T.text(ctx, c.title, cx + 18, y + 34, 'bold 30px ' + T.FONT_HEAD, T.INK, 'left', 'middle');
      T.text(ctx, '[' + (i + 1) + ']', cx + w - 18, y + 30, 'bold 16px ' + T.FONT_BODY, T.RED, 'right', 'middle');
      T.text(ctx, c.gain, cx + 18, y + 78, 'bold 22px ' + T.FONT_BODY, T.INK, 'left', 'middle');
      T.text(ctx, c.cost, cx + 18, y + 108, 'bold 22px ' + T.FONT_BODY, T.RED, 'left', 'middle');
      T.text(ctx, c.line1, cx + 18, y + 148, 'bold 18px ' + T.FONT_BODY, T.INK, 'left', 'middle');
      T.text(ctx, c.line2, cx + 18, y + 174, 'bold 18px ' + T.FONT_BODY, T.INK, 'left', 'middle');
      T.text(ctx, c.tale, cx + 18, y + 212, 'italic 15px ' + T.FONT_BODY, '#5a4632', 'left', 'middle');
      if (picked) {
        T.text(ctx, '✓ PICKED', cx + w / 2, y + h - 22, 'bold 22px ' + T.FONT_BODY, T.RED, 'center', 'middle');
      }
      cards.push({ key: c.key, x: cx, y: y, w: w, h: h, picked: picked });
    }
    if (layout) layout.cards = cards;
  }

  function ledgerPanel(ctx, x, y, w, h, layout) {
    T.panel(ctx, x, y, w, h, T.CREAM, T.INK, 2);
    T.text(ctx, 'LEDGER — LEG 2', x + 14, y + 24, 'bold 17px ' + T.FONT_BODY, T.RED, 'left', 'middle');
    var rows = ST.LEDGER;
    var i, ry = y + 58;
    for (i = 0; i < rows.length; i++) {
      var v = rows[i].value;
      var vs = (v >= 0 ? '+' : '−') + fmt(Math.abs(v));
      T.text(ctx, rows[i].label, x + 14, ry, 'bold 18px ' + T.FONT_BODY, T.INK, 'left', 'middle');
      T.text(ctx, vs, x + w - 14, ry, 'bold 18px ' + T.FONT_BODY, v >= 0 ? '#2e7d32' : T.RED, 'right', 'middle');
      ry += 32;
    }
    ctx.save();
    ctx.strokeStyle = T.INK;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(x + 14, ry - 8);
    ctx.lineTo(x + w - 14, ry - 8);
    ctx.stroke();
    ctx.restore();
    T.text(ctx, 'FINAL', x + 14, ry + 18, 'bold 20px ' + T.FONT_BODY, T.RED, 'left', 'middle');
    T.text(ctx, fmt(2860), x + w - 14, ry + 18, 'bold 20px ' + T.FONT_BODY, T.RED, 'right', 'middle');
    if (layout) layout.ledger = { x: x, y: y, w: w, h: h };
  }

  function goldChartPanel(ctx, x, y, w, h, layout) {
    T.panel(ctx, x, y, w, h, T.CREAM, T.INK, 2);
    T.text(ctx, 'GOLD — THE LEG', x + 14, y + 24, 'bold 17px ' + T.FONT_BODY, T.RED, 'left', 'middle');
    var px0 = x + 44, px1 = x + w - 30, py0 = y + 44, py1 = y + h - 44;
    var pts = ST.GOLD_PATH;
    var i, pt;
    var min = 1000, max = 2900;
    function X(i) { return px0 + (px1 - px0) * i / (pts.length - 1); }
    function Y(g) { return py1 - (py1 - py0) * (g - min) / (max - min); }
    ctx.save();
    ctx.strokeStyle = T.GOLD_DARK;
    ctx.lineWidth = 3;
    ctx.beginPath();
    for (i = 0; i < pts.length; i++) {
      if (i === 0) ctx.moveTo(X(i), Y(pts[i].gold));
      else ctx.lineTo(X(i), Y(pts[i].gold));
    }
    ctx.stroke();
    for (i = 0; i < pts.length; i++) {
      pt = pts[i];
      ctx.fillStyle = T.RED;
      ctx.beginPath();
      ctx.arc(X(i), Y(pt.gold), 6, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = T.CREAM;
      ctx.lineWidth = 2;
      ctx.stroke();
      T.text(ctx, fmt(pt.gold), X(i), Y(pt.gold) - 16, 'bold 16px ' + T.FONT_BODY, T.INK, 'center', 'middle');
      T.text(ctx, pt.label, X(i), py1 + 20, 'bold 15px ' + T.FONT_BODY, T.INK, 'center', 'middle');
    }
    ctx.restore();
    if (layout) layout.goldChart = { x: x, y: y, w: w, h: h };
  }

  global.TW_HUD = {
    fmt: fmt, topBar: topBar, bottomBar: bottomBar,
    goalPanel: goalPanel, behaviourPanel: behaviourPanel,
    windPanel: windPanel, holdCrewPanel: holdCrewPanel,
    shipPanel: shipPanel, officersStrip: officersStrip,
    portCards: portCards, ledgerPanel: ledgerPanel,
    goldChartPanel: goldChartPanel
  };
})(window);
