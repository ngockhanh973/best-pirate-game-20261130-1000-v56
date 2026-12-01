// ship.js — the muzzle anchor ONLY (no flat code ship is drawn anywhere).
// The hero brig LANTERNDUSK is a painting in shots 1+3, and the port's
// ships are paintings in shot 2. Drawing a flat vector boat on top of a
// painting is what made e641dfc read as "the same" — the flat brown hull
// and cream sails CLASH with the painted sea. So this file draws NOTHING.
// It holds the one thing the code still needs from the painted ship: the
// muzzle — the painted flash on the hero's broadside where the arc starts.
// (367, 480) in the sail, (367, 507) in the battle. The arc starts there;
// the probe checks it. There is no miniShip, no smallShip, no code hull.

export const MUZZLE_SAIL = [367, 480];
export const MUZZLE_BATTLE = [367, 507];

// The painted muzzle for a phase (the arc's start and the ship's bow).
export function muzzleFor(phase) {
  return phase === 'battle' ? MUZZLE_BATTLE : MUZZLE_SAIL;
}
