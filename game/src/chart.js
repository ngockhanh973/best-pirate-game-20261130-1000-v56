// chart.js — TIDEWRAKE v62: the charted sea.
// One job: draw the port map. Ports are dots on a dark chart with a route
// line and a YOU marker. v62 fix: every port label is clamped inside the
// chart with a 16px inset, so no label is ever cut by the panel edge
// (v61 clipped MARROW at the top and WRECKBELL at the bottom).
(function (global) {
  'use strict';
  var T = global.TW_THEME;
  var ST = global.TW_STATE;

  var INSET = 16;

  function drawChart(ctx, x, y, w, h, s, layout) {
    var mapX = x + 8, mapY = y + 30, mapW = w - 16, mapH = h - 38;
    T.panel(ctx, x, y, w, h, T.NAVY_DARK, T.INK, 2);
    T.text(ctx, 'CHART — 6 PORTS · F6 · 2 OF 12', x + 12, y + 20,
      'bold 15px ' + T.FONT_BODY, T.RED, 'left', 'middle');

    ctx.save();
    ctx.fillStyle = '#1a2c52';
    ctx.fillRect(mapX, mapY, mapW, mapH);
    ctx.strokeStyle = 'rgba(255,255,255,0.10)';
    ctx.lineWidth = 1;
    var gx, gy;
    for (gx = 1; gx < 4; gx++) {
      ctx.beginPath();
      ctx.moveTo(mapX + mapW * gx / 4, mapY);
      ctx.lineTo(mapX + mapW * gx / 4, mapY + mapH);
      ctx.stroke();
    }
    for (gy = 1; gy < 3; gy++) {
      ctx.beginPath();
      ctx.moveTo(mapX, mapY + mapH * gy / 3);
      ctx.lineTo(mapX + mapW, mapY + mapH * gy / 3);
      ctx.stroke();
    }

    function plot(px, py) {
      return {
        x: mapX + INSET + (px / 100) * (mapW - INSET * 2),
        y: mapY + INSET + (py / 100) * (mapH - INSET * 2)
      };
    }

    // Sailed route: Copperlaw -> Gullrest -> you.
    var route = [plot(10, 68), plot(30, 52), plot(52, 58)];
    ctx.strokeStyle = T.GOLD;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(route[0].x, route[0].y);
    ctx.lineTo(route[1].x, route[1].y);
    ctx.lineTo(route[2].x, route[2].y);
    ctx.stroke();

    var labels = [];
    ST.PORTS.forEach(function (p) {
      var pt = plot(p.x, p.y);
      ctx.fillStyle = T.GOLD;
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, 6, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = T.INK;
      ctx.lineWidth = 1.5;
      ctx.stroke();
      var font = 'bold 13px ' + T.FONT_BODY;
      var tw = T.textW(ctx, p.name, font);
      var lx = T.clamp(pt.x - tw / 2, mapX + 4, mapX + mapW - 4 - tw);
      var ly = pt.y - 12;
      if (ly < mapY + 12) ly = pt.y + 20;
      if (ly > mapY + mapH - 4) ly = pt.y - 12;
      T.text(ctx, p.name, lx, ly, font, T.CREAM, 'left', 'middle');
      labels.push({ text: p.name, x: lx, y: ly - 7, w: tw, h: 14 });
    });

    // YOU marker: white ring on the route.
    var you = plot(52, 58);
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.arc(you.x, you.y, 10, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(you.x, you.y, 3.5, 0, Math.PI * 2);
    ctx.fill();
    var youFont = 'bold 13px ' + T.FONT_BODY;
    var youW = T.textW(ctx, 'YOU', youFont);
    var youX = T.clamp(you.x - youW / 2, mapX + 4, mapX + mapW - 4 - youW);
    // The YOU label sits ABOVE the dot by default: below it, it collided
    // with WRECKBELL in the short (sail) chart.
    var youY = you.y - 20;
    if (youY < mapY + 12) youY = you.y + 22;
    T.text(ctx, 'YOU', youX, youY, youFont, '#ffffff', 'left', 'middle');
    labels.push({ text: 'YOU', x: youX, y: youY - 7, w: youW, h: 14 });

    ctx.restore();

    if (layout) {
      layout.minimap = { x: x, y: y, w: w, h: h, mapX: mapX, mapY: mapY, mapW: mapW, mapH: mapH, portLabels: labels };
    }
    return { x: x, y: y, w: w, h: h };
  }

  global.TW_CHART = { drawChart: drawChart, INSET: INSET };
})(window);
