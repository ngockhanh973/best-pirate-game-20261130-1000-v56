// ship.js — the hero ship's anchors. The hero is a painting (bg-sail.png /
// bg-battle.png), never a vector drawing, so this module holds no ship shape:
// it holds the points the HUD attaches to — the cannon muzzle the arc leaves
// from, and the places the ship's own labels sit.

import { CANON } from './state.js';

// Muzzle points measured from the paintings (the cannon mouth in each bg).
export const MUZZLE_SAIL = CANON.muzzle.sail;
export const MUZZLE_BATTLE = CANON.muzzle.battle;

// Where the range rings sit in shot 1 (the arc's far end).
export const RINGS_SAIL = CANON.arcTarget.sail;

// Where the enemy hull sits in shot 3 (the arc's far end).
export const ENEMY_BATTLE = CANON.arcTarget.battle;

// The hero's name and class, quoted on the ship panel.
export const HERO = { name: 'LANTERNDUSK', cls: 'BRIG', guns: 5 };

// The hero's speed on each leg, as the ship panel quotes it.
export function heroSpeed(shot) {
  return shot === 2 ? 7.8 : shot === 3 ? 8.4 : 9.2;
}
