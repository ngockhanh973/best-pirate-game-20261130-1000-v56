// The crimson sloop is a real FSM, not a picture: perception writes facts
// to a blackboard, the state table owns the transitions, steering follows.
// Hysteresis stops flicker: chase enters at 5.0 nm, exits at 6.5 nm.
import { CANON } from './state.js';

export const SLOOP_STATES = {
  PATROL: 'PATROL',
  CLOSING: 'CLOSING',
  ATTACK: 'ATTACK',
  FLEEING: 'FLEEING',
};

export const CHASE_ENTER_NM = 5.0;
export const CHASE_EXIT_NM = 6.5;
export const FLEE_HULL = 50;
export const ATTACK_NM = 2.5;

export function makeSloop() {
  return {
    state: SLOOP_STATES.PATROL,
    hull: 100,
    distNm: 6.8,
    blackboard: { target: null, canSee: false, lastKnown: null },
    transitions: [],
  };
}

export function senseSloop(sloop, player) {
  const bb = sloop.blackboard;
  bb.canSee = sloop.distNm <= CHASE_EXIT_NM;
  bb.target = bb.canSee ? player : null;
  if (bb.canSee) bb.lastKnown = { x: player.x, y: player.y };
}

export function stepSloop(sloop, dt, player) {
  senseSloop(sloop, player);
  const from = sloop.state;
  if (sloop.hull <= FLEE_HULL) {
    sloop.state = SLOOP_STATES.FLEEING;
  } else if (sloop.state === SLOOP_STATES.PATROL && sloop.distNm <= CHASE_ENTER_NM) {
    sloop.state = SLOOP_STATES.CLOSING;
  } else if (sloop.state === SLOOP_STATES.CLOSING && sloop.distNm >= CHASE_EXIT_NM) {
    sloop.state = SLOOP_STATES.PATROL;
  } else if (sloop.state === SLOOP_STATES.CLOSING && sloop.distNm <= ATTACK_NM) {
    sloop.state = SLOOP_STATES.ATTACK;
  } else if (sloop.state === SLOOP_STATES.ATTACK && sloop.distNm > 3.5) {
    sloop.state = SLOOP_STATES.CLOSING;
  }
  if (from !== sloop.state) {
    sloop.transitions.push({ from, to: sloop.state, at: player.time || 0 });
  }
  // Wind-aware steering: the sloop loses way sailing into the wind.
  const windFactor = player.windKt >= 18 ? 0.82 : 1.0;
  const speed = (sloop.state === SLOOP_STATES.FLEEING ? 11 : 7.5) * windFactor;
  if (sloop.state === SLOOP_STATES.CLOSING || sloop.state === SLOOP_STATES.ATTACK) {
    sloop.distNm = Math.max(1.2, sloop.distNm - speed * dt * 0.08);
  } else if (sloop.state === SLOOP_STATES.FLEEING) {
    sloop.distNm = Math.min(9.5, sloop.distNm + speed * dt * 0.08);
  }
  return sloop.state;
}

export function sloopLabel(sloop) {
  if (sloop.state === SLOOP_STATES.FLEEING) return 'FLEEING';
  if (sloop.state === SLOOP_STATES.ATTACK) return 'FIRING';
  if (sloop.state === SLOOP_STATES.CLOSING) return 'CLOSING';
  return 'PATROL';
}

export { CANON };
