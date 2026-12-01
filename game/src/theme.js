// theme.js — TIDEWRAKE v62: palette, fonts and canvas primitives.
// One job: every drawing helper the renderers share. No game data here.
(function (global) {
  'use strict';

  var CREAM = '#f7ead0';
  var CREAM_DARK = '#e8d5ae';
  var INK = '#2a1c10';
  var RED = '#a31621';
  var RED_DARK = '#7d0f18';
  var GOLD = '#e8b64c';
  var GOLD_DARK = '#b98a2e';
  var NAVY = '#1d2f4d';
  var NAVY_DARK = '#12203a';
  var TEAL = '#1f7a6d';
  var SKY = '#f2a65a';

  var FONT_HEAD = '"Georgia", "Times New Roman", serif';
  var FONT_BODY = '"Trebuchet MS", "Segoe UI", sans-serif';

  function clamp(v, lo, hi) { return v < lo ? lo : v > hi ? hi : v; }
  function lerp(a, b, t) { return a + (b - a) * t; }

  function rr(ctx, x, y, w, h, r) {
    r = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  function panel(ctx, x, y, w, h, fill, stroke, lw) {
    ctx.save();
    ctx.fillStyle = fill || CREAM;
    ctx.strokeStyle = stroke || INK;
    ctx.lineWidth = lw || 2;
    rr(ctx, x, y, w, h, 10);
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }

  function pill(ctx, x, y, w, h, fill, stroke) {
    ctx.save();
    ctx.fillStyle = fill;
    ctx.strokeStyle = stroke || GOLD;
    ctx.lineWidth = 2;
    rr(ctx, x, y, w, h, h / 2);
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }

  function text(ctx, s, x, y, font, color, align, baseline) {
    ctx.save();
    ctx.font = font;
    ctx.fillStyle = color;
    ctx.textAlign = align || 'left';
    ctx.textBaseline = baseline || 'alphabetic';
    ctx.fillText(s, x, y);
    ctx.restore();
  }

  function textW(ctx, s, font) {
    ctx.save();
    ctx.font = font;
    var w = ctx.measureText(s).width;
    ctx.restore();
    return w;
  }

  function headline(ctx, s, x, y, px, color, strokeColor) {
    ctx.save();
    ctx.font = '900 ' + px + 'px ' + FONT_HEAD;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.lineJoin = 'round';
    ctx.strokeStyle = strokeColor || INK;
    ctx.lineWidth = Math.max(4, px / 9);
    ctx.strokeText(s, x, y);
    ctx.fillStyle = color || CREAM;
    ctx.fillText(s, x, y);
    ctx.restore();
  }

  function bar(ctx, x, y, w, h, frac, fill, bg) {
    ctx.save();
    rr(ctx, x, y, w, h, h / 2);
    ctx.fillStyle = bg || 'rgba(0,0,0,0.25)';
    ctx.fill();
    if (frac > 0) {
      rr(ctx, x, y, Math.max(h, w * clamp(frac, 0, 1)), h, h / 2);
      ctx.fillStyle = fill || GOLD;
      ctx.fill();
    }
    ctx.restore();
  }

  function compassRose(ctx, cx, cy, r, headingDeg) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.fillStyle = NAVY_DARK;
    ctx.beginPath();
    ctx.arc(0, 0, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = GOLD;
    ctx.lineWidth = 2.5;
    ctx.stroke();
    ctx.fillStyle = CREAM;
    ctx.font = 'bold ' + Math.round(r * 0.42) + 'px ' + FONT_BODY;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('N', 0, -r + r * 0.28);
    ctx.fillText('S', 0, r - r * 0.28);
    ctx.fillText('W', -r + r * 0.30, 0);
    ctx.fillText('E', r - r * 0.30, 0);
    var a = (headingDeg - 90) * Math.PI / 180;
    ctx.rotate(a);
    ctx.fillStyle = RED;
    ctx.beginPath();
    ctx.moveTo(0, -r * 0.72);
    ctx.lineTo(r * 0.20, 0);
    ctx.lineTo(-r * 0.20, 0);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = CREAM;
    ctx.beginPath();
    ctx.moveTo(0, r * 0.72);
    ctx.lineTo(r * 0.20, 0);
    ctx.lineTo(-r * 0.20, 0);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function cover(ctx, img, x, y, w, h) {
    if (!img || !img.naturalWidth) return;
    var s = Math.max(w / img.naturalWidth, h / img.naturalHeight);
    var dw = img.naturalWidth * s, dh = img.naturalHeight * s;
    ctx.drawImage(img, x + (w - dw) / 2, y + (h - dh) / 2, dw, dh);
  }

  global.TW_THEME = {
    CREAM: CREAM, CREAM_DARK: CREAM_DARK, INK: INK, RED: RED, RED_DARK: RED_DARK,
    GOLD: GOLD, GOLD_DARK: GOLD_DARK, NAVY: NAVY, NAVY_DARK: NAVY_DARK,
    TEAL: TEAL, SKY: SKY, FONT_HEAD: FONT_HEAD, FONT_BODY: FONT_BODY,
    clamp: clamp, lerp: lerp, rr: rr, panel: panel, pill: pill,
    text: text, textW: textW, headline: headline, bar: bar,
    compassRose: compassRose, cover: cover
  };
})(window);
