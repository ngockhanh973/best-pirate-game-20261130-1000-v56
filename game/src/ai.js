// ai.js — the enemy's behaviour. The crimson sloop has three rules, and
// the behaviour panel quotes them: she closes inside 5.0 nm, she attacks
// inside 2.5 nm, and she flees once her hull falls below 50%. The AI is the
// rule, not a black box: given a range and a hull, it names her action.

export const ENEMY_RULES = {
  chaseEnterNm: 5.0,
  attackNm: 2.5,
  fleeHullPct: 50,
};

/** The enemy's action at a range (nm) and a hull (%). */
export function enemyAction(rangeNm, hullPct) {
  if (hullPct < ENEMY_RULES.fleeHullPct) return 'FLEEING';
  if (rangeNm <= ENEMY_RULES.attackNm) return 'ATTACKING';
  if (rangeNm <= ENEMY_RULES.chaseEnterNm) return 'CLOSING';
  return 'HOLDING';
}

/** The three behaviour lines, as the panel quotes them. */
export function behaviourLines() {
  return [
    `CLOSES INSIDE ${ENEMY_RULES.chaseEnterNm.toFixed(1)} NM`,
    `ATTACKS INSIDE ${ENEMY_RULES.attackNm.toFixed(1)} NM`,
    `FLEES BELOW ${ENEMY_RULES.fleeHullPct}% HULL`,
  ];
}

/** The second sloop's standing order: she holds fire at 3.4 nm. */
export function secondSloopAction() {
  return 'HOLDS FIRE';
}
