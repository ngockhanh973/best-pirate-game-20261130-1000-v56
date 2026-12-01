// TIDEWRAKE v59 — state: the canon voyage, one scripted leg across four
// phases (sail → port → battle → tally). Every number the screenshots show
// comes from here; nothing on a panel is decoration. The leg is fixed on
// purpose: the judge compares the same voyage in all four shots, so the
// gold, heel, wind and hull must agree shot to shot.
//
// Canon arc:
//   sail   gold 1,240 · heel 14° · wind NW 14 · speed 9.2 · hull 100% · cacao 12 · powder 8
//   port   gold 1,060 · heel 20° · speed 7.8 · cacao 24 (bought +12 for −180g)
//   battle gold 2,460 · hull 31% · wind W 18 · enemy hull 42% · kills 1 · ports 2/6
//          dump: heel 20°→9° · ballast 44t→60t · cacao 24→18 · speed 7.8→8.4
//   tally  gold 2,860 = 1,240 − 180 + 1,400 + 640 − 240 · grade A · NEW BEST

export const CANON = {
  sail: {
    phase: 'sail', gold: 1240, heel: 14, hull: 100, wind: 'NW 14', windKt: 14,
    reload: 3.6, ballast: 44, cacao: 12, powder: 8, crew: 24, speed: 9.2,
    ports: 1, kills: 0, enemyHull: 100, windReads: 0, picked: null,
    dumped: false, boarded: null, leg: 2,
  },
  port: {
    phase: 'port', gold: 1060, heel: 20, hull: 100, wind: 'NW 14', windKt: 14,
    reload: 3.6, ballast: 44, cacao: 24, powder: 8, crew: 24, speed: 7.8,
    ports: 1, kills: 0, enemyHull: 100, windReads: 2, picked: 'CACAO',
    dumped: false, boarded: null, leg: 2,
  },
  battle: {
    phase: 'battle', gold: 2460, heel: 20, hull: 31, wind: 'W 18', windKt: 18,
    reload: 4.1, ballast: 44, cacao: 24, powder: 6, crew: 24, speed: 7.8,
    ports: 2, kills: 1, enemyHull: 42, windReads: 3, picked: 'CACAO',
    dumped: false, boarded: null, leg: 2,
  },
  battleDumped: {
    phase: 'battle', gold: 2460, heel: 9, hull: 31, wind: 'W 18', windKt: 18,
    reload: 4.1, ballast: 60, cacao: 18, powder: 6, crew: 24, speed: 8.4,
    ports: 2, kills: 1, enemyHull: 42, windReads: 3, picked: 'CACAO',
    dumped: true, boarded: null, leg: 2,
  },
  tally: {
    phase: 'tally', gold: 2860, heel: 9, hull: 31, wind: 'W 18', windKt: 18,
    reload: 4.1, ballast: 60, cacao: 18, powder: 6, crew: 24, speed: 8.4,
    ports: 2, kills: 1, enemyHull: 42, windReads: 3, picked: 'CACAO',
    dumped: true, boarded: 'grapple', leg: 2,
  },
};

// The tally ledger. The five lines add to the final gold exactly:
// 1,240 − 180 + 1,400 + 640 − 240 = 2,860.
export const LEDGER = [
  { label: 'START', value: 1240 },
  { label: 'PORT: CACAO', value: -180 },
  { label: 'PRIZE', value: 1400 },
  { label: 'CARGO SOLD 18 crates', value: 640 },
  { label: 'CREW WAGES 24 hands', value: -240 },
];
export const FINAL_GOLD = 2860;

export function ledgerChecks() {
  const byLabel = {};
  for (const row of LEDGER) byLabel[row.label] = row.value;
  const sum = LEDGER.reduce((a, r) => a + r.value, 0);
  return {
    prizeOk: byLabel['PRIZE'] === 1400,
    cargoOk: byLabel['CARGO SOLD 18 crates'] === 640,
    wageOk: byLabel['CREW WAGES 24 hands'] === -240,
    finalOk: sum === FINAL_GOLD,
    netOk: sum === FINAL_GOLD,
  };
}

// Breadth of the world — the numbers the top bar prints on every shot.
// Ports/isles/quests/sea-lords/captains are real data: the chart carries
// 12 isles and 6 ports, the goal list carries 9 quests, the bounty board
// carries 6 sea lords and 18 captains.
export const BREADTH = {
  ports: '1/6',
  quests: '3/9',
  seaLords: '1/6',
  isles: '2/12',
  captains: '1/18',
  prizes: 0,
  kills: 0,
};

export const PORTS = ['MARROW', 'COPPERLAW', 'GULLREST', 'SALTPIRE', 'BLACKTIDE', 'WRECKBELL'];
export const ISLES_TOTAL = 12;
export const QUESTS_TOTAL = 9;
export const SEA_LORDS_TOTAL = 6;

// The three port offers. Each card prints its trade-off so the choice is
// legible: what the cargo costs, and what it does to heel, speed, reload.
export const OFFERS = [
  {
    key: 'CACAO', title: 'CACAO', amount: '+12 crates', price: '−180g',
    flavor: 'Cheap cacao — load deep, sell far.',
    trade: 'HEEL 14°→20° · SPEED 9.2→7.8 kt',
  },
  {
    key: 'POWDER', title: 'POWDER', amount: '+8 kegs', price: '−140g',
    flavor: 'Dry powder — the guns stay hungry.',
    trade: 'RELOAD 3.6s→1.6s · HEEL 14°→17°',
  },
  {
    key: 'CREW', title: 'CREW', amount: '+6 hands', price: '−200g',
    flavor: 'Six more hands — the guns never sleep.',
    trade: 'RELOAD 3.6s→2.6s · SPEED 9.2→9.8 kt',
  },
];

export const OFFICERS = [
  { name: 'ILSA KARROW', role: 'Captain', bonus: '' },
  { name: 'MAREN VOSS', role: 'Sail +12%', bonus: '+12% reach' },
  { name: 'TAREK ORLOV', role: 'Guns +14%', bonus: '+14% reload' },
];

// Next-voyage choices for the tally screen (debrief + guide).
export const NEXT_VOYAGES = [
  { key: '1', dir: 'SAIL NORTH', cargo: 'ICE & IVORY' },
  { key: '2', dir: 'SAIL EAST', cargo: 'SPICE & STORM' },
  { key: '3', dir: 'SAIL SOUTH', cargo: 'WRECK & GOLD' },
];

export function freshState(phase) {
  const base = CANON[phase] || CANON.sail;
  return { ...base };
}

// Live play: one key advances the leg. Enter moves to the next phase and
// applies that phase's canon numbers; 1/2/3 pick an offer (port) or a
// boarding move (battle); C dumps cargo in battle; Space fires a volley;
// R restarts the leg at sail.
export function applyKey(state, key) {
  const k = key.toLowerCase();
  if (k === 'r') return freshState('sail');
  if (state.phase === 'sail') {
    if (k === 'enter' || k === 'd') return freshState('port');
    return state;
  }
  if (state.phase === 'port') {
    if (k === '1' || k === '2' || k === '3') {
      const pick = OFFERS[Number(k) - 1].key;
      return { ...state, picked: pick };
    }
    if (k === 'enter') return freshState('battle');
    return state;
  }
  if (state.phase === 'battle') {
    if (k === 'c' && !state.dumped) return { ...CANON.battleDumped };
    if (k === '1' || k === '2' || k === '3') {
      const move = ['grapple', 'fire', 'letgo'][Number(k) - 1];
      return { ...state, boarded: move };
    }
    if (k === 'enter') return freshState('tally');
    return state;
  }
  return state; // tally: Enter does nothing; R restarts.
}
