// theme.js — TIDEWRAKE v64: the shared look. One poster palette (cream
// panels, navy ink, one hot red, one cold teal), and the drawing helpers
// every panel in the game is built from: panel, pill, plain text, outlined
// text, the big display headline, and the gold subhead.
(function (global) {
  'use strict';
  var C = {
    cream: '#f7ead0', cream2: '#efe0bd', ink: '#241a12', inkSoft: '#4a3b2c',
    red: '#8b1e2d', redBright: '#b03040', gold: '#c9a227', goldSoft: '#e3c878',
    teal: '#2ec4b6', tealSoft: '#7fd8cf', navy: '#1b2a4a', navySoft: '#26365e',
    white: '#fff8e8', green: '#2e6b34'
  };
  function rr(ctx, x, y, w, h, r) {
    ctx.beginPath();
    if (ctx.roundRect) ctx.roundRect(x, y, w, h, r); else ctx.rect(x, y, w, h);
  }
  function panel(ctx, x, y, w, h, fill, stroke) {
    ctx.save();
    ctx.fillStyle = fill || C.cream; ctx.strokeStyle = stroke || C.ink; ctx.lineWidth = 2.5;
    rr(ctx, x, y, w, h, 10); ctx.fill(); ctx.stroke();
    ctx.restore();
  }
  function pill(ctx, x, y, w, h, fill, stroke) {
    ctx.save();
    ctx.fillStyle = fill; ctx.strokeStyle = stroke || C.ink; ctx.lineWidth = 2;
    rr(ctx, x, y, w, h, h / 2); ctx.fill(); ctx.stroke();
    ctx.restore();
  }
  function txt(ctx, s, x, y, font, color, align, baseline) {
    ctx.save();
    ctx.font = font; ctx.fillStyle = color;
    ctx.textAlign = align || 'left'; ctx.textBaseline = baseline || 'alphabetic';
    ctx.fillText(s, x, y);
    ctx.restore();
  }
  function outlineTxt(ctx, s, x, y, font, fill, stroke, lw) {
    ctx.save();
    ctx.font = font; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.lineJoin = 'round'; ctx.strokeStyle = stroke; ctx.lineWidth = lw || 6;
    ctx.strokeText(s, x, y); ctx.fillStyle = fill; ctx.fillText(s, x, y);
    ctx.restore();
  }
  // Big display headline: cream fill, dark outline, slight drop shadow.
  function headline(ctx, s, cx, cy, px) {
    ctx.save();
    ctx.font = '900 ' + px + 'px Georgia, "Times New Roman", serif';
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round';
    ctx.shadowColor = 'rgba(0,0,0,0.45)'; ctx.shadowBlur = 0; ctx.shadowOffsetY = 3;
    ctx.strokeStyle = '#1d130a'; ctx.lineWidth = Math.max(5, px / 11);
    ctx.strokeText(s, cx, cy);
    ctx.shadowOffsetY = 0;
    ctx.fillStyle = '#fff6dd'; ctx.fillText(s, cx, cy);
    ctx.restore();
  }
  // Subhead: gold, dark outline, so it reads over bright sky or sea.
  function subhead(ctx, s, cx, y, px) {
    outlineTxt(ctx, s, cx, y, 'bold ' + px + 'px Georgia, serif', '#f2d06b', '#241608', Math.max(3, px / 6));
  }
  function measure(ctx, s, font) {
    ctx.save(); ctx.font = font;
    var w = ctx.measureText(s).width; ctx.restore();
    return w;
  }
  global.TW_THEME = { C: C, panel: panel, pill: pill, txt: txt, outlineTxt: outlineTxt, headline: headline, subhead: subhead, measure: measure, rr: rr };
})(window);
