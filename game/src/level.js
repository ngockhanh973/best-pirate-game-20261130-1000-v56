// level.js — the world of TIDEWRAKE as real data, not decoration.
// Six ports, twelve isles, nine quests and six sea lords are the breadth the
// screenshots print (top bar, chart, tally). Every name here is drawn somewhere:
// ports and isles are markers on the chart, quests are the tally checklist,
// sea lords are the bounties the goal line hunts. Adding a name here without
// drawing it would be inventing breadth — so each list is also a draw list.

export const SHIP_NAME = 'LANTERNDUSK';
export const CAPTAIN = 'Ilsa Karrow';
export const HOME_PORT = 'Copperlaw Reach';

// The six ports of the charted sea. fx/fy are the chart fractions (0..1) used
// by the minimap and the tally chart; the route strings are the sailing order.
export const PORTS = [
  { id: 'copperlaw', name: 'COPPERLAW', fx: 0.10, fy: 0.62, note: 'Cheap cacao' },
  { id: 'marrow', name: 'MARROW', fx: 0.28, fy: 0.30, note: 'Salt and rope' },
  { id: 'gullrest', name: 'GULLREST', fx: 0.45, fy: 0.52, note: 'Lighthouse isle' },
  { id: 'wreckbell', name: 'WRECKBELL', fx: 0.52, fy: 0.78, note: 'Wreck salvage' },
  { id: 'saltpire', name: 'SALTPIRE', fx: 0.72, fy: 0.34, note: 'Powder mills' },
  { id: 'blacktide', name: 'BLACKTIDE', fx: 0.86, fy: 0.58, note: 'No questions' },
];

// Twelve isles: small chart markers between the ports. They are the "12 ISLES"
// the top bar counts; the chart draws each one as a dot with a name on hover.
export const ISLES = [
  { name: 'Gull Rock', fx: 0.38, fy: 0.42 },
  { name: 'Tern Cay', fx: 0.20, fy: 0.48 },
  { name: 'Widow Rock', fx: 0.60, fy: 0.44 },
  { name: 'Palm Shard', fx: 0.78, fy: 0.68 },
  { name: 'Kettle Isle', fx: 0.34, fy: 0.70 },
  { name: 'Sable Bar', fx: 0.66, fy: 0.20 },
  { name: 'Heron Cay', fx: 0.48, fy: 0.24 },
  { name: 'Driftwood', fx: 0.90, fy: 0.42 },
  { name: 'Marrow Cay', fx: 0.16, fy: 0.34 },
  { name: 'Lantern Rock', fx: 0.58, fy: 0.62 },
  { name: 'Crab Key', fx: 0.82, fy: 0.80 },
  { name: 'Fog Bank', fx: 0.42, fy: 0.86 },
];

// Nine quests: the voyage checklist. The first three are done in this leg
// (REACH GULLREST, DUMP CARGO, SINK THE SLOOP); the rest are the next legs.
export const QUESTS = [
  { id: 'reach', name: 'REACH GULLREST', done: true },
  { id: 'dump', name: 'DUMP CARGO', done: true },
  { id: 'sink', name: 'SINK THE SLOOP', done: true },
  { id: 'chart', name: 'CHART 6 PORTS', done: false },
  { id: 'powder', name: 'STOCK POWDER', done: false },
  { id: 'crew', name: 'HIRE 6 HANDS', done: false },
  { id: 'lighthouse', name: 'LIGHT GULLREST', done: false },
  { id: 'wreck', name: 'SALVAGE WRECKBELL', done: false },
  { id: 'lord', name: 'SINK A SEA LORD', done: false },
];

// Six sea lords: the bounty ladder. Morrow (CRIMSON SLOOP) is lord 1 of 6 and
// is beaten in this leg; the other five are the next voyages.
export const SEA_LORDS = [
  { id: 'morrow', name: 'MORROW', ship: 'CRIMSON SLOOP', bounty: 1400, defeated: true },
  { id: 'annis', name: 'ANNIS', ship: 'BLACK WICK', bounty: 1800, defeated: false },
  { id: 'coyle', name: 'COYLE', ship: 'IRON SOVEREIGN', bounty: 2400, defeated: false },
  { id: 'wick', name: 'WICK', ship: 'SORREL HOUND', bounty: 3100, defeated: false },
  { id: 'sable', name: 'SABLE', ship: 'SABLE JACK', bounty: 4200, defeated: false },
  { id: 'sovereign', name: 'SOVEREIGN', ship: 'GILDED CORSAIR', bounty: 6000, defeated: false },
];

// The three officers. Their bonuses are real: Maren's reach and Tarek's reload
// are the numbers the port cards print (RELOAD 3.6s -> 1.6s / 2.6s).
export const OFFICERS = [
  { name: 'ILSA KARROW', role: 'Captain', bonus: 'Commands the leg', face: 'ilsa' },
  { name: 'MAREN VOSS', role: 'Sail +12%', bonus: 'Sailing Master', face: 'maren' },
  { name: 'TAREK ORLOV', role: 'Guns +14%', bonus: 'Master Gunner', face: 'tarek' },
];

// The three legs of the voyage. Leg 2 is the one the screenshots play.
export const LEGS = [
  { n: 1, name: 'OUT OF COPPERLAW', ports: 1 },
  { n: 2, name: 'THROUGH THE STORM', ports: 2 },
  { n: 3, name: 'THE LONG REACH', ports: 3 },
];

export function doneQuests() {
  return QUESTS.filter((q) => q.done);
}

export function beatenLords() {
  return SEA_LORDS.filter((l) => l.defeated);
}

export function currentLord() {
  return SEA_LORDS.find((l) => !l.defeated) || SEA_LORDS[SEA_LORDS.length - 1];
}
