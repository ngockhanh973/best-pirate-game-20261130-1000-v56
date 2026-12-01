// wind.js — the wind model. Wind heels the ship, bends the shot and decides
// how fast she runs on a beam reach. The numbers are small and exact so the
// HUD can quote them and the probe can check them.

// The shot bends once the heel passes 9 degrees: 6 px per degree over.
// bend(20) = 66, bend(9) = 0 — the probe asserts exactly these two.
export function bend(heelDeg) {
  return Math.max(0, (heelDeg - 9) * 6);
}

// The shot's deflection in degrees is half the heel: heel 14 bends the
// shot 7 degrees off true. The shot-1 subhead quotes this number.
export function shotBendDegrees(heelDeg) {
  return heelDeg / 2;
}

// The wind veers on a slow, readable clock: 18 hours to the next veer.
export function veerInHours() {
  return 18;
}

// Beam-reach label for the compass panel: the ship's speed on a beam reach.
export function beamReachLabel(speedKn) {
  return `BEAM REACH · ${speedKn.toFixed(1)} kn`;
}

// Wind label for the compass panel and the bottom bar.
export function windLabel(dir, speedKn) {
  return `WIND ${dir} ${speedKn}`;
}

// Veer label for the compass panel.
export function veerLabel() {
  return `VEERS IN ${veerInHours()} h`;
}

// Heel label for the bottom bar.
export function heelLabel(heelDeg) {
  return `HEEL ${heelDeg}°`;
}

// A point of sail from the wind angle: with the wind on the beam the ship
// runs her fastest; dead downwind she wallows.
export function pointOfSail(windAngleDeg) {
  const a = Math.abs(((windAngleDeg % 360) + 360) % 360);
  if (a < 30 || a > 330) return 'IN IRONS';
  if (a < 60 || a > 300) return 'CLOSE HAULED';
  if (a < 120 || a > 240) return 'BEAM REACH';
  if (a < 160 || a > 200) return 'BROAD REACH';
  return 'RUNNING';
}
