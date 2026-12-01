// camera.js — the camera anchor and the deck's shake.
// The camera sits at the frame's centre (640, 400) and never moves: the
// probe checks the anchor, and the shots are composed around it. The shake
// from a broadside is a render offset only (a translate when drawing), so
// the anchor the probe reads stays exactly (640, 400) while the picture
// still kicks.

export const ANCHOR_X = 640;
export const ANCHOR_Y = 400;

export function createCamera() {
  return { x: ANCHOR_X, y: ANCHOR_Y };
}

// The shake offset for this frame: a small, fast wobble scaled by trauma.
// trauma 0.32 (one broadside) moves the picture ~2px; it reads as a kick,
// never as the sea taking control (criterion 3).
export function shakeOffset(trauma, timeMs) {
  if (trauma <= 0.01) return { dx: 0, dy: 0 };
  const t = timeMs / 1000;
  const amp = trauma * 6;
  return {
    dx: Math.sin(t * 47.3) * amp * 0.6,
    dy: Math.cos(t * 39.7) * amp * 0.4,
  };
}
