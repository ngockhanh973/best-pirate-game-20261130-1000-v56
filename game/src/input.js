// Keyboard: WASD helm, Space fire, C dump cargo, 1/2/3 buy in port,
// Enter sail on. Edge-triggered presses so one tap is one action.
export function makeInput() {
  return { keys: new Set(), pressed: new Set(), locked: false };
}

export function attachInput(input) {
  window.addEventListener('keydown', (e) => {
    if (e.repeat) return;
    input.keys.add(e.code);
    input.pressed.add(e.code);
    if (['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.code)) {
      e.preventDefault();
    }
  });
  window.addEventListener('keyup', (e) => input.keys.delete(e.code));
  window.addEventListener('blur', () => { input.keys.clear(); });
}

export function wasPressed(input, code) {
  return input.pressed.has(code);
}

export function isDown(input, code) {
  return input.keys.has(code);
}

export function endFrameInput(input) {
  input.pressed.clear();
}

// Helm: A/D turn, W/S trim speed. Returns a heading delta in radians.
export function helmDelta(input, dt) {
  let d = 0;
  if (isDown(input, 'KeyA') || isDown(input, 'ArrowLeft')) d -= 1;
  if (isDown(input, 'KeyD') || isDown(input, 'ArrowRight')) d += 1;
  return d * 1.4 * dt;
}
