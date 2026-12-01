// Wind is a system, not a number on a card: it sets heel from ballast, and
// heel bends the cannon arc. Read the wind, trim the ballast, hit the shot.
import { CANON } from './state.js';

export const WIND_POINTS = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];

export function windAngleDeg(dir) {
  return WIND_POINTS.indexOf(dir) * 45;
}

// Heel grows with wind pressure and falls as ballast rises.
export function heelFromBallast(ballastT, windKt) {
  const load = ballastT / CANON.ballastMax;
  return Math.round(windKt * 1.15 * (1 - load * 0.55));
}

// The arc bends sideways with heel: more heel, wider miss.
export function arcBendPx(heelDeg) {
  return Math.round(heelDeg * 7.5);
}

export function readWind(state) {
  const dir = state.wind.split(' ')[0];
  return {
    dir,
    kt: state.windKt,
    angle: windAngleDeg(dir),
    heel: heelFromBallast(state.ballast, state.windKt),
    reads: state.windReads,
  };
}
