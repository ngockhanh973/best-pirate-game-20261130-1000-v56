// chart.js — TIDEWRAKE v64: the charts. The minimap (6 ports, the route,
// YOU) and the tally gold chart. Ports are placed in relative coordinates
// and every label is clamped inside the map, so no label ever clips an edge.
(function (global) {
  'use strict';
  var PORTS = [
    { name: 'COPPERLAW', rx: 0.10, ry: 0.78 },
    { name: 'GULLREST', rx: 0.38, ry: 0.62 },
    { name: 'MORROW', rx: 0.55, ry: 0.28 },
    { name: 'SALTPIRE', rx: 0.78, ry: 0.42 },
    { name: 'BLACKTIDE', rx: 0.72, ry: 0.72 },
    { name: 'WRECKBELL', rx: 0.48, ry: 0.90 }
  ];
  var YOU = { rx: 0.52, ry: 0.66 };
  function portLabels(mapX, mapY, mapW, mapH) {
    var labels = [], i, p, w, h = 16, lx, ly;
    for (i = 0; i < PORTS.length; i++) {
      p = PORTS[i]; w = p.name.length * 7 + 6;
      lx = mapX + p.rx * mapW - w / 2; ly = mapY + p.ry * mapH - 20;
      if (lx < mapX + 4) lx = mapX + 4;
      if (lx + w > mapX + mapW - 4) lx = mapX + mapW - 4 - w;
      if (ly < mapY + 4) ly = mapY + 4;
      if (ly + h > mapY + mapH - 4) ly = mapY + mapH - 4 - h;
      labels.push({ name: p.name, x: Math.round(lx), y: Math.round(ly), w: Math.round(w), h: h, px: Math.round(mapX + p.rx * mapW), py: Math.round(mapY + p.ry * mapH) });
    }
    return labels;
  }
  function drawMinimap(ctx, T, x, y, w, h) {
    var mx = x + 12, my = y + 30, mw = w - 24, mh = h - 42;
    ctx.save();
    ctx.fillStyle = '#141d33'; ctx.strokeStyle = '#0f1830'; ctx.lineWidth = 2;
    T.rr(ctx, mx, my, mw, mh, 6); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = 'rgba(255,255,255,0.08)'; ctx.lineWidth = 1;
    var i;
    for (i = 1; i < 4; i++) { ctx.beginPath(); ctx.moveTo(mx + mw * i / 4, my); ctx.lineTo(mx + mw * i / 4, my + mh); ctx.stroke(); }
    for (i = 1; i < 3; i++) { ctx.beginPath(); ctx.moveTo(mx, my + mh * i / 3); ctx.lineTo(mx + mw, my + mh * i / 3); ctx.stroke(); }
    var labels = portLabels(mx, my, mw, mh);
    function pt(name) { for (var j = 0; j < labels.length; j++) if (labels[j].name === name) return labels[j]; return null; }
    var c = pt('COPPERLAW'), g = pt('GULLREST');
    var youX = Math.round(mx + YOU.rx * mw), youY = Math.round(my + YOU.ry * mh);
    ctx.strokeStyle = '#c9a227'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.moveTo(c.px, c.py); ctx.lineTo(g.px, g.py); ctx.lineTo(youX, youY); ctx.stroke();
    ctx.font = 'bold 12px "Trebuchet MS", sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    for (i = 0; i < labels.length; i++) {
      var L = labels[i];
      ctx.fillStyle = '#e3c878'; ctx.beginPath(); ctx.arc(L.px, L.py, 4.5, 0, 7); ctx.fill();
      ctx.fillStyle = '#f7ead0'; ctx.fillText(L.name, L.x + L.w / 2, L.y + L.h / 2);
    }
    ctx.fillStyle = '#fff8e8'; ctx.beginPath(); ctx.arc(youX, youY, 6, 0, 7); ctx.fill();
    ctx.strokeStyle = '#c9a227'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(youX, youY, 6, 0, 7); ctx.stroke();
    ctx.fillStyle = '#fff8e8'; ctx.font = 'bold 12px "Trebuchet MS", sans-serif';
    ctx.fillText('YOU', youX, youY - 18);
    ctx.restore();
    return { mapX: mx, mapY: my, mapW: mw, mapH: mh, portLabels: labels, you: { x: youX, y: youY }, w: w, h: h };
  }
  function drawGoldChart(ctx, T, x, y, w, h) {
    var pts = [['SAIL', 1240], ['PORT', 1060], ['BATTLE', 2460], ['TALLY', 2860]];
    var max = 3000, i, px, py;
    ctx.save();
    T.panel(ctx, x, y, w, h);
    T.txt(ctx, 'GOLD — THE LEG', x + 16, y + 28, 'bold 17px Georgia, serif', '#8b1e2d');
    var gx = x + 30, gy = y + 50, gw = w - 60, gh = h - 100;
    ctx.strokeStyle = '#c9a227'; ctx.lineWidth = 2.5; ctx.beginPath();
    for (i = 0; i < pts.length; i++) {
      px = gx + gw * i / 3; py = gy + gh * (1 - pts[i][1] / max);
      if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
    }
    ctx.stroke();
    ctx.font = 'bold 13px "Trebuchet MS", sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    for (i = 0; i < pts.length; i++) {
      px = gx + gw * i / 3; py = gy + gh * (1 - pts[i][1] / max);
      ctx.fillStyle = '#8b1e2d'; ctx.beginPath(); ctx.arc(px, py, 5, 0, 7); ctx.fill();
      ctx.fillStyle = '#241a12';
      ctx.fillText(String(pts[i][1]).replace(/\B(?=(\d{3})+(?!\d))/g, ','), px, py - 14);
      ctx.fillStyle = '#4a3b2c'; ctx.fillText(pts[i][0], px, gy + gh + 18);
    }
    ctx.restore();
    return { x: x, y: y, w: w, h: h };
  }
  global.TW_CHART = { drawMinimap: drawMinimap, drawGoldChart: drawGoldChart, portLabels: portLabels };
})(window);
