// camera.js — the view. The four shots are fixed frames (1280x800, no
// scrolling), so the camera is just the viewport plus a shake offset the
// feel module feeds it when a broadside lands.

export const VIEW = { w: 1280, h: 800 };

/** A camera: the viewport plus a transient shake offset. */
export function createCamera() {
  return { x: 0, y: 0, shakeX: 0, shakeY: 0 };
}

/** Apply the camera (including shake) to a context before drawing. */
export function applyCamera(ctx, camera) {
  ctx.save();
  ctx.translate(camera.x + camera.shakeX, camera.y + camera.shakeY);
}

/** Undo applyCamera after drawing. */
export function releaseCamera(ctx) {
  ctx.restore();
}
