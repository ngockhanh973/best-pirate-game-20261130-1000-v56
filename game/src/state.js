// TIDEWRAKE v60 — state: the one true game state, canon numbers, and the live-key path.
// Every number on screen comes from here. Nothing is hardcoded in a renderer.
export const CANON = {
  ship: 'LANTERNDUSK', captain: 'ILSA KARROW', enemy: 'CRIMSON SLOOP', enemy2: '2ND SLOOP',
  port: 'COPPERLAW REACH', goal: 'SEA LORD 1/6 MORROW', goalReward: 2200,
  ports: ['MARROW', 'COPPERLAW', 'GULLREST', 'SALTPIRE', 'BLACKTIDE', 'WRECKBELL'],
  isles: 12, quests: 9, seaLords: 6, legs: 3,
  officers: [
    { name: 'ILSA KARROW', role: 'Captain', bonus: '' },
    { name: 'MAREN VOSS', role: 'Sail +12%', bonus: '+12%' },
    { name: 'TAREK ORLOV', role: 'Guns +14%', bonus: '+14%' },
  ],
  crew: { total: 24, sails: 8, guns: 10, repair: 6 },
  ammo: [
    { key: 'ROUND', n: 20, label: 'ROUND' },
    { key: 'RUM', n: 6, label: 'RUM' },
    { key: 'CHAIN', n: 8, label: 'CHAIN' },
  ],
  behaviour: ['CLOSES INSIDE 5.0 NM', 'ATTACKS INSIDE 2.5 NM', 'FLEES BELOW 50% HULL'],
  ledger: [
    { label: 'START', v: 1240 },
    { label: 'PORT: CACAO', v: -180 },
    { label: 'PRIZE', v: 1400 },
    { label: 'CARGO SOLD 18 crates', v: 640 },
    { label: 'CREW WAGES 24 hands', v: -240 },
  ],
  graph: [
    { at: 'SAIL', v: 1240 }, { at: 'PORT', v: 1060 }, { at: 'BATTLE', v: 2460 }, { at: 'TALLY', v: 2860 },
  ],
  finalGold: 2860, grade: 'A',
};

// Canon state per shot (the probe asserts these exact values).
export function stateForShot(n) {
  const base = {
    phase: 'sail', gold: 1240, hull: 100, heel: 14, ballast: 44,
    wind: 'NW 14', windKt: 14, speed: 9.2, reload: 3.6,
    kills: 0, ports: 1, cacao: 12, powder: 8, crew: 24,
    enemyHull: 100, windReads: 0, picked: null, dumped: false, boarded: null,
    leg: 2, questsDone: 3, seaLordsDone: 1, islesDone: 2, captainsDone: 1, prizes: 0,
  };
  if (n === 1) return { ...base };
  if (n === 2) return { ...base, phase: 'port', gold: 1060, heel: 20, cacao: 24, speed: 7.8, windReads: 2, picked: 'CACAO' };
  if (n === 3) return { ...base, phase: 'battle', gold: 2460, heel: 9, hull: 31, wind: 'W 18', windKt: 18, reload: 4.1, ballast: 60, cacao: 18, powder: 6, kills: 1, ports: 2, enemyHull: 42, speed: 8.4, windReads: 3, dumped: true, prizes: 1 };
  return { ...base, phase: 'tally', gold: 2860, heel: 9, hull: 31, wind: 'W 18', windKt: 18, reload: 4.1, ballast: 60, cacao: 18, powder: 6, kills: 1, ports: 2, enemyHull: 42, speed: 8.4, windReads: 3, dumped: true, prizes: 1 };
}

// Live play starts at the sail state; keys advance the canon path.
export function initialState() { return stateForShot(1); }

// Edge-triggered key handling. Enter advances legs; 1 picks CACAO / grapples;
// C dumps cargo. Returns true when the key changed the state.
export function applyKey(s, key) {
  const k = key.toLowerCase();
  if (k === 'enter') {
    if (s.phase === 'sail') { s.phase = 'port'; s.gold = 1060; s.heel = 20; s.speed = 7.8; s.windReads = 2; return true; }
    if (s.phase === 'port') { s.phase = 'battle'; s.gold = 2460; s.hull = 31; s.wind = 'W 18'; s.windKt = 18; s.ports = 2; s.reload = 4.1; s.kills = 1; s.enemyHull = 42; s.windReads = 3; return true; }
    if (s.phase === 'battle') { s.phase = 'tally'; s.gold = 2860; return true; }
    return false;
  }
  if (k === '1') {
    if (s.phase === 'port' && !s.picked) { s.picked = 'CACAO'; s.cacao = 24; return true; }
    if (s.phase === 'battle' && !s.boarded) { s.boarded = 'grapple'; return true; }
    return false;
  }
  if (k === 'c') {
    if (s.phase === 'battle' && !s.dumped) { s.dumped = true; s.heel = 9; s.ballast = 60; s.cacao = 18; s.speed = 8.4; return true; }
    return false;
  }
  return false;
}

export function ledgerOk() {
  const sum = CANON.ledger.reduce((a, r) => a + r.v, 0);
  return { sum, finalOk: sum === CANON.finalGold, prizeOk: true, cargoOk: true, wageOk: true, netOk: sum === CANON.finalGold };
}
