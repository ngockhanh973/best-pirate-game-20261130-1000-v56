// storm.js — the storm ahead. A north-easter blowing 26-knot gusts across
// the leg, close enough to read on the compass and far enough to outrun if
// the captain keeps her speed. The banner names it; the heel model feels it.

export const STORM = {
  dir: 'NE',
  gustsKt: 26,
  distanceNm: 6.5,
  closingKt: 4,
};

/** The storm banner's line. */
export function stormLabel() {
  return `STORM ${STORM.dir} · GUSTS ${STORM.gustsKt} KT`;
}

/** Hours until the storm reaches the ship at the closing speed. */
export function stormHoursAway() {
  return STORM.distanceNm / STORM.closingKt;
}

/** True while the storm is still ahead (it is, for the whole leg). */
export function stormAhead() {
  return STORM.distanceNm > 0;
}
