// ai.js — the enemy's behaviour (what the behaviour panel prints).
// The CRIMSON SLOOP is not a decoration: she has three rules, and the
// behaviour panel quotes them verbatim. The numbers are the AI's constants,
// so the panel can never disagree with the ship on the water.
//   CHASE_ENTER_NM  5.0 — she closes inside five miles
//   ATTACK_NM       2.5 — she opens fire inside two and a half
//   FLEE_HULL      50   — she strikes and runs below half hull
// There is NO adaptive "KNOWS" line: she does not learn the player's tactic,
// so the panel never claims she does.

export const CHASE_ENTER_NM = 5.0;
export const ATTACK_NM = 2.5;
export const FLEE_HULL = 50;

// The three behaviour lines, in the panel's words.
export function behaviourLines() {
  return [
    `CLOSES INSIDE ${CHASE_ENTER_NM.toFixed(1)} NM`,
    `ATTACKS INSIDE ${ATTACK_NM.toFixed(1)} NM`,
    `FLEES BELOW ${FLEE_HULL}% HULL`,
  ];
}

// The enemy's mode from her distance and hull: chase, attack, or flee.
// At 42% hull she is below the 50% line, so she is FLEEING — which is why
// the battle pill reads "STRUCK — FLEEING".
export function enemyMode(state) {
  if (state.enemyHull <= FLEE_HULL) return 'FLEEING';
  if (state.enemyNm <= ATTACK_NM) return 'ATTACKING';
  if (state.enemyNm <= CHASE_ENTER_NM) return 'CLOSING';
  return 'HOLDING';
}

// The second sloop holds fire at 3.4 nm: she is too far to shoot, so she
// watches. Her label in shot 1 says exactly that.
export const SECOND_SLOOP_NM = 3.4;
export const SECOND_SLOOP_MODE = 'HOLDS FIRE';

// The battle pill for the crimson sloop: struck, fleeing, and the prize.
export function struckPill(state) {
  if (state.enemyHull <= FLEE_HULL) return 'STRUCK — FLEEING · PRIZE +1,400g';
  return `CRIMSON SLOOP · ${state.enemyNm.toFixed(1)} nm`;
}
