// sloop.js — the two enemy sloops. Both are paintings in the backgrounds;
// the game never draws a flat sloop. What the game draws are their pills:
// a parchment label with the sloop's name, range and what she is doing,
// sitting on open water (never in the sky, never over a ship).

/** The second sloop: holds fire at 3.4 nm, shown as a text pill only. */
export const SECOND_SLOOP = {
  name: '2ND SLOOP',
  rangeNm: 3.4,
  status: 'HOLDS FIRE',
  // Open water, mid-right of shot 1 (measured from the v57 layout).
  at: [850, 540],
  // Bottom-right of the port (shot 2), stacked above the crimson pill.
  atPort: [1150, 595],
};

/** The crimson sloop: the enemy under fire, shown as a text pill only. */
export const CRIMSON_SLOOP = {
  name: 'CRIMSON SLOOP',
  rangeNm: 2.1,
  status: 'AT ANCHOR',
  hull: 100,
  // Bottom-right of the port (shot 2), below the 2nd-sloop pill.
  atPort: [1150, 668],
};

/** Pill lines for the second sloop. */
export function secondSloopLines() {
  return [SECOND_SLOOP.name, `${SECOND_SLOOP.rangeNm} nm · ${SECOND_SLOOP.status}`];
}

/** Pill lines for the crimson sloop in the port. */
export function crimsonSloopLines() {
  return [CRIMSON_SLOOP.name, `${CRIMSON_SLOOP.status} · HULL ${CRIMSON_SLOOP.hull}%`];
}
