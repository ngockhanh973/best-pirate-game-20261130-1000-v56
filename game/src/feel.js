// feel.js — juice: the kick of a broadside and the flash of a hit. A
// broadside shakes the frame for a third of a second; a hit flashes the
// edge of the screen red. Both decay to nothing on their own.

/** Create the feel state (shake + flash, both decaying). */
export function createFeel() {
  return { shake: 0, flash: 0 };
}

/** Kick the frame (a broadside) and flash the edge (a hit). */
export function kick(feel, strength = 1) {
  feel.shake = Math.max(feel.shake, 7 * strength);
  feel.flash = Math.max(feel.flash, 0.35 * strength);
}

/** Decay the feel state by dt seconds; returns the shake offset. */
export function updateFeel(feel, dt) {
  feel.shake = Math.max(0, feel.shake - dt * 28);
  feel.flash = Math.max(0, feel.flash - dt * 1.4);
  const m = feel.shake;
  return {
    x: (Math.random() * 2 - 1) * m,
    y: (Math.random() * 2 - 1) * m,
  };
}

/** The red edge flash after a hit (call after the scene is drawn). */
export function drawFlash(ctx, feel, w, h) {
  if (feel.flash <= 0) return;
  ctx.save();
  ctx.strokeStyle = `rgba(179, 46, 46, ${feel.flash})`;
  ctx.lineWidth = 18;
  ctx.strokeRect(0, 0, w, h);
  ctx.restore();
}
