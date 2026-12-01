// wind.js — the wind that changes how you sail (criterion 2).
// The wind is a sailing system, not a label: it sets the speed and the heel,
// and reading it (WIND READS 0/5 -> 3/5) is the voyage's clock. The leg runs
// NW 14 out of Copperlaw and veers W 18 in the battle — the veer is why the
// arc bends and why dumping cargo matters.

export const WIND_POINTS = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];

// The wind label the HUD prints: "NW 14" or "W 18".
export function windLabel(state) {
  return `${state.windDir} ${state.windKt}`;
}

// The wind's compass bearing in degrees (NW = 315, W = 270): the compass
// rose and the sail trim read from this.
export function windBearing(state) {
  return { N: 0, NE: 45, E: 90, SE: 135, S: 180, SW: 225, W: 270, NW: 315 }[state.windDir] ?? 315;
}

// Speed factor: a following wind pushes the brig; a head wind costs her.
// NW 14 on the Copperlaw reach is a beam reach (fast); W 18 in the battle
// is on the quarter (still fast, but the heel grows).
export function windSpeedFactor(state) {
  return state.windKt >= 18 ? 1.12 : 1.0;
}

// How much the wind heels the brig at the current ballast. Heavy ballast
// (44t) heels less; the storm gust adds heel on top (see storm.js).
export function windHeel(state) {
  const base = state.windKt >= 18 ? 9 : 14;
  const ballastSettle = state.ballast >= 60 ? -5 : 0;
  return base + ballastSettle;
}

// The wind-reads clock: "WIND READS n/5". It advances when the leg advances
// (port reads the wind twice, the battle once more).
export function windReadsLabel(state) {
  return `WIND READS ${state.windReads}/${state.windReadsMax}`;
}
