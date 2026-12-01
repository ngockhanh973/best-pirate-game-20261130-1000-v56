// input.js — the keyboard (edge-triggered, one frame per press).
// A key press lives for exactly one frame: the shoot script presses a
// key, waits 150ms, and the game must have consumed it by then. So the
// `pressed` set is filled on keydown (ignoring repeats) and emptied by
// endFrameInput at the end of each frame. Held keys (for the helm) live
// in `held`. The bindings are the control bar's: WASD helm, SPACE fire,
// C dump, 1/2/3 board-or-buy, Enter advance, M audio.

import { advancePhase, pickCargo, dumpCargo, board } from './state.js';
import { fireVolley } from './feel.js';
import { ensureAudio } from './audio.js';

export const pressed = new Set();
export const held = new Set();

export function attachInput() {
  window.addEventListener('keydown', (e) => {
    if (e.repeat) return;
    pressed.add(e.key);
    held.add(e.key);
    if (e.key === ' ') e.preventDefault();
  });
  window.addEventListener('keyup', (e) => {
    held.delete(e.key);
  });
}

// Clear the edge-triggered set at the end of the frame.
export function endFrameInput() {
  pressed.clear();
}

// Consume this frame's presses for the current phase. Returns true if
// anything changed (so the loop knows to re-render immediately).
export function consumeInput(game, now) {
  const state = game.state;
  let changed = false;
  const has = (k) => pressed.has(k);
  // M: audio on (a user gesture — the only thing M does).
  if (has('m') || has('M')) ensureAudio();
  // Enter: advance the leg (sail -> port -> battle -> tally).
  if (has('Enter')) {
    advancePhase(state);
    changed = true;
  }
  // C: dump cargo (battle only) — heel 20 -> 9, ballast 44 -> 60.
  if (has('c') || has('C')) {
    if (state.phase === 'battle' && !state.dumped) {
      dumpCargo(state);
      changed = true;
    }
  }
  // Space: fire a volley (sail + battle).
  if (has(' ')) {
    if (state.phase === 'sail' || state.phase === 'battle') {
      fireVolley(game.feel, now);
      changed = true;
    }
  }
  // 1/2/3: buy in the port, board in the battle.
  for (const key of ['1', '2', '3']) {
    if (!has(key)) continue;
    if (state.phase === 'port') {
      pickCargo(state, key);
      changed = true;
    } else if (state.phase === 'battle') {
      board(state, key);
      changed = true;
    }
  }
  return changed;
}
