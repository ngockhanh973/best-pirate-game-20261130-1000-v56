// Canon: the one set of numbers every shot, the code and the ledger agree on.
// Gold chain: 1,240 -> 1,060 (-180) -> 2,460 (+1,400) -> 2,860 (+640 -240).
// The true net is +1,620.
export const SHIP_NAME = 'LANTERNDUSK';

export const CANON = {
  goldStart: 1240,
  goldPort: 1060,
  goldBattle: 2460,
  goldFinal: 2860,
  portCost: 180,
  prizePerHull: 14,
  prizeHull: 100,
  prizeGold: 1400,
  cargoCrates: 18,
  cargoGold: 640,
  wagePerHand: 10,
  crewHands: 24,
  wageGold: 240,
  netGold: 1620,
  heelSail: 14,
  heelPort: 20,
  heelBattle: 9,
  speedSail: 9.2,
  speedPort: 7.8,
  speedBattle: 8.4,
  windSail: 'NW 14',
  windBattle: 'W 18',
  gustKt: 26,
  reloadSail: 3.6,
  reloadPowder: 1.6,
  reloadCrew: 2.6,
  reloadBattle: 4.1,
  ballastSail: 44,
  ballastBattle: 60,
  ballastMax: 120,
  cacaoStart: 12,
  cacaoPort: 24,
  cacaoBattle: 18,
  powderStart: 8,
  powderBattle: 6,
  hullStart: 100,
  hullBattle: 31,
  hullLost: 69,
  killsBattle: 1,
  portsStart: 1,
  portsBattle: 2,
  portsTotal: 6,
  enemyHull: 42,
  secondSloopNm: 3.4,
  cratesOverboard: 6,
};

export const PORTS = [
  { name: 'COPPERLAW', fx: 0.08, fy: 0.80 },
  { name: 'MARROW', fx: 0.32, fy: 0.52 },
  { name: 'GULLREST', fx: 0.55, fy: 0.46 },
  { name: 'SALTPIRE', fx: 0.86, fy: 0.52 },
  { name: 'WRECKBELL', fx: 0.55, fy: 0.84 },
  { name: 'BLACKTIDE', fx: 0.86, fy: 0.84 },
];

// Breadth data (v56, real — drawn on the chart / counted in the tally,
// never invented on the image): 12 isles, 9 quests, 6 sea lords.
export const ISLES = [
  { name: 'TURTLEBACK', fx: 0.20, fy: 0.25 },
  { name: 'CORMORANT', fx: 0.45, fy: 0.20 },
  { name: 'SABLE', fx: 0.70, fy: 0.25 },
  { name: 'LANTERN', fx: 0.15, fy: 0.60 },
  { name: 'CORAL', fx: 0.40, fy: 0.70 },
  { name: 'FOGHORN', fx: 0.65, fy: 0.75 },
  { name: 'SEAGULL', fx: 0.90, fy: 0.30 },
  { name: 'ANCHOR', fx: 0.25, fy: 0.90 },
  { name: 'DRIFTWOOD', fx: 0.45, fy: 0.90 },
  { name: 'PELICAN', fx: 0.70, fy: 0.90 },
  { name: 'STARFISH', fx: 0.90, fy: 0.65 },
  { name: 'MOONSHELL', fx: 0.05, fy: 0.40 },
];

export const QUESTS = [
  { name: 'REACH GULLREST', done: true },
  { name: 'DUMP CARGO', done: true },
  { name: 'SINK THE SLOOP', done: true },
  { name: 'REACH SALTPIRE', done: false },
  { name: 'CHART 12 ISLES', done: false },
  { name: 'SINK 6 SEA LORDS', done: false },
  { name: 'SELL 18 CRATES', done: false },
  { name: 'READ THE WIND 5/5', done: false },
  { name: 'FIND BLACKTIDE', done: false },
];

// Six sea lords hold bounties on this reach. One is already sunk:
// Captain Morrow of the CRIMSON SLOOP (prize +1,400g in the battle).
export const SEA_LORDS = [
  { name: 'CAPTAIN MORROW', ship: 'CRIMSON SLOOP', bounty: 1400, defeated: true },
  { name: 'THE CRIMSON COUNTESS', ship: 'VELVET TIDE', bounty: 2100, defeated: false },
  { name: 'BLACK JACK ROURKE', ship: 'IRON GULL', bounty: 1800, defeated: false },
  { name: 'SABLE JACK', ship: 'NIGHT HERON', bounty: 1600, defeated: false },
  { name: 'THE WRECKBELL WITCH', ship: 'BELLWETHER', bounty: 2400, defeated: false },
  { name: 'IRON MARA', ship: 'COLD ANVIL', bounty: 2000, defeated: false },
];

// The officers aboard LANTERNDUSK. Their bonuses are the crew's edge:
// Maren's reach and Tarek's reload are already baked into the ship's
// numbers (arc range, reload times) — the strip shows them, not a dead list.
export const OFFICERS = [
  { name: 'ILSA KARROW', role: 'Captain', bonus: '', tag: 'Captain' },
  { name: 'MAREN VOSS', role: 'Sail Master', bonus: '+12% reach', tag: 'Sail +12%' },
  { name: 'TAREK ORLOV', role: 'Master Gunner', bonus: '+14% reload', tag: 'Guns +14%' },
];

export const PHASES = {
  sail: {
    gold: 1240, hull: 100, cacao: 12, powder: 8, crew: 24,
    heel: 14, heelBefore: 14, speed: 9.2, speedBefore: 9.2,
    wind: 'NW 14', windKt: 14, reload: 3.6, kills: 0, ports: 1,
    ballast: 44, windReads: 0, enemyNm: 2.1, enemyState: 'CLOSING',
    enemyHull: 100, grade: null,
  },
  port: {
    gold: 1060, hull: 100, cacao: 24, powder: 8, crew: 24,
    heel: 20, heelBefore: 14, speed: 7.8, speedBefore: 9.2,
    wind: 'NW 14', windKt: 14, reload: 3.6, kills: 0, ports: 1,
    ballast: 44, windReads: 2, enemyNm: 4.5, enemyState: 'CLOSING',
    enemyHull: 100, grade: null, picked: 'CACAO',
  },
  battle: {
    gold: 2460, hull: 31, cacao: 18, powder: 6, crew: 24,
    heel: 9, heelBefore: 20, speed: 8.4, speedBefore: 7.8,
    wind: 'W 18', windKt: 18, reload: 4.1, kills: 1, ports: 2,
    ballast: 60, windReads: 3, enemyNm: 3.4, enemyState: 'FLEEING',
    enemyHull: 42, grade: null, boarded: null,
  },
  tally: {
    gold: 2860, hull: 31, cacao: 18, powder: 6, crew: 24,
    heel: 9, heelBefore: 20, speed: 8.4, speedBefore: 7.8,
    wind: 'W 18', windKt: 18, reload: 4.1, kills: 1, ports: 2,
    ballast: 60, windReads: 3, enemyNm: 3.4, enemyState: 'FLEEING',
    enemyHull: 42, grade: 'A',
  },
};

export function applyPhase(name) {
  const snap = PHASES[name] || PHASES.sail;
  const state = JSON.parse(JSON.stringify(snap));
  state.phase = name;
  state.ballastPct = Math.round((state.ballast / CANON.ballastMax) * 100);
  state.ship = { x: 0, y: 0, heading: -0.35, speed: state.speed };
  state.time = 0;
  state.seed = 20261130;
  return state;
}
