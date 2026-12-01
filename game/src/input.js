// input.js — keyboard input. Helm, fire, dump, board and advance, each on
// two keys where the hand expects them (WASD and the arrows both helm).
// The module only dispatches: the game decides what each key does on its
// current leg, and the probe counts helm reads through the voyage.

/** Bind keys to handlers. `handlers` maps a key code to a function. */
export function bindKeys(handlers) {
  const onKey = (ev) => {
    const fn = handlers[ev.code] ?? handlers[ev.key];
    if (!fn) return;
    if (ev.code === 'Space' || ev.code.startsWith('Arrow')) ev.preventDefault();
    fn(ev);
  };
  window.addEventListener('keydown', onKey);
  return () => window.removeEventListener('keydown', onKey);
}

/** The helm keys (port / starboard), each on two keys. */
export const HELM_KEYS = {
  port: ['KeyA', 'ArrowLeft'],
  starboard: ['KeyD', 'ArrowRight'],
  sailUp: ['KeyW', 'ArrowUp'],
  sailDown: ['KeyS', 'ArrowDown'],
};

/** True when `ev` is one of the helm keys. */
export function isHelmKey(ev) {
  return [...HELM_KEYS.port, ...HELM_KEYS.starboard, ...HELM_KEYS.sailUp, ...HELM_KEYS.sailDown].includes(ev.code);
}
