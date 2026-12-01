// Camera follow: exponential smoothing (never a fixed per-frame lerp),
// a 24px deadzone so small helm wiggles do not move the frame, and an 80px
// look-ahead eased toward the ship's heading so turns do not whip.
// Look-ahead applies ONLY while the ship is actually sailing (W held):
// when stationary the look eases back to 0, so a parked ship never drifts
// the capture frame off its anchor (v56 bug: the stationary sail heading
// pulled the camera ~52px off before the fix).
export const DEADZONE = 24;
export const LOOKAHEAD = 80;

export function makeCamera() {
  return { x: 0, y: 0, lookX: 0, lookY: 0, shakeX: 0, shakeY: 0 };
}

export function stepCamera(cam, target, dt, moving) {
  const rate = 6;
  const k = 1 - Math.exp(-rate * dt);
  const wantLookX = moving ? Math.cos(target.heading) * LOOKAHEAD : 0;
  const wantLookY = moving ? Math.sin(target.heading) * LOOKAHEAD : 0;
  cam.lookX += (wantLookX - cam.lookX) * k;
  cam.lookY += (wantLookY - cam.lookY) * k;
  const goalX = target.x + cam.lookX;
  const goalY = target.y + cam.lookY;
  const dx = goalX - cam.x;
  const dy = goalY - cam.y;
  const dist = Math.hypot(dx, dy);
  if (dist > DEADZONE) {
    const pull = (dist - DEADZONE) * k;
    cam.x += (dx / dist) * pull;
    cam.y += (dy / dist) * pull;
  }
  return cam;
}

export function cameraOffset(cam, viewW, viewH) {
  return {
    x: viewW / 2 - cam.x + cam.shakeX,
    y: viewH / 2 - cam.y + cam.shakeY,
  };
}
