// TIDEWRAKE v61 — the leg's canon state and its phase transitions.
// Every number a shot shows comes from here, so the four shots, the live
// keys and the probe all agree. No number is typed into a renderer.
export const SHIP = 'LANTERNDUSK';
export const LEG = 2;
export const PORTS_TOTAL = 6;
export const ISLES_TOTAL = 12;
export const CAPTAINS_TOTAL = 18;
export const SEA_LORDS_TOTAL = 6;
export const QUESTS_TOTAL = 9;

// Ballast is hull weight plus cargo: 32t of hull + 1t per cacao crate.
export const HULL_TONNES = 32;
// The Crimson Sloop's hull: 220 HP. One volley lands 127 damage.
export const ENEMY_MAX_HP = 220;
export const VOLLEY_BALLS = 5;
export const VOLLEY_HITS = [29, 29];
export const RUM_SHOT_DMG = 69;
export const VOLLEY_DMG = VOLLEY_HITS[0] + VOLLEY_HITS[1] + RUM_SHOT_DMG; // 127

export const CREW = { total: 24, sails: 8, guns: 10, repair: 6 };
export const OFFICERS = [
  { name: 'ILSA KARROW', role: 'Captain', tint: '#3a5a8c' },
  { name: 'MAREN VOSS', role: 'Sail +12%', tint: '#8c3a3a' },
  { name: 'TAREK ORLOV', role: 'Guns +14%', tint: '#8c7a3a' },
];
export const AMMO_START = { ball: 20, rum: 6, chain: 8, grape: 4 };
export const PORT_CARDS = [
  {
    key: 'CACAO', title: 'CACAO', gain: '+12 crates', cost: '−180g',
    effect: 'HEEL 14° → 20° · SPEED 9.2 → 7.8 kt',
    flavour: 'Cheap cacao — load deep, sell far.',
  },
  {
    key: 'POWDER', title: 'POWDER', gain: '+8 kegs', cost: '−140g',
    effect: 'RELOAD 3.6s → 2.6s · HEEL 14° → 17°',
    flavour: 'Dry powder — the guns stay hungry.',
  },
  {
    key: 'CREW', title: 'CREW', gain: '+6 hands', cost: '−200g',
    effect: 'RELOAD 3.6s → 3.1s · SPEED 9.2 → 9.8 kt',
    flavour: 'Six more hands — the guns never sleep.',
  },
];
export const NEXT_VOYAGES = [
  { n: 1, name: 'SAIL NORTH', sub: 'ICE & IVORY' },
  { n: 2, name: 'SAIL EAST', sub: 'SPICE & STORM' },
  { n: 3, name: 'SAIL SOUTH', sub: 'WRECK & GOLD' },
];
export const LEDGER = [
  { label: 'START', value: 1240 },
  { label: 'PORT: CACAO', value: -180 },
  { label: 'PRIZE', value: 1400 },
  { label: 'CARGO SOLD 18 crates', value: 640 },
  { label: 'CREW WAGES 24 hands', value: -240 },
];
export const LEDGER_FINAL = 2860; // 1240 − 180 + 1400 + 640 − 240

export function createState() {
  return {
    phase: 'sail',
    gold: 1240,
    hull: 100,
    heel: 14,
    wind: 'NW 14',
    windKt: 14,
    speed: 9.2,
    reload: 3.6,
    powder: 8,
    cacao: 12,
    ballast: 44, // 32 + 12 cacao
    ammo: { ...AMMO_START },
    crew: { ...CREW },
    kills: 0,
    prizes: 0,
    ports: 1,
    quests: 3,
    seaLords: 1,
    isles: 2,
    captains: 1,
    windReads: 1, // read 1 of 3: the opening wind read
    picked: null,
    dumped: false,
    dumpedCrates: 0,
    boarded: null,
    enemyHull: 100,
    enemyHp: ENEMY_MAX_HP,
    storm: 'NE · GUSTS 26 KT',
  };
}

// Reload in seconds: base 3.6, +0.5 while the hull is under half, minus
// whatever the picked port card bought. At port with CACAO picked it is
// still 3.6; in battle at 31% hull it is 4.1.
export function reloadFor(s) {
  let r = 3.6;
  if (s.hull < 50) r += 0.5;
  if (s.picked === 'POWDER') r -= 1.0;
  if (s.picked === 'CREW') r -= 0.5;
  return Math.round(r * 10) / 10;
}

export function ballastFor(cacao) {
  return HULL_TONNES + cacao;
}

// The four staged snapshots. A shot shows the leg AFTER its decision:
// shot 2 is the port once CACAO is picked, shot 3 the battle once the
// cargo is dumped, shot 4 the tally once the cargo is sold.
export function applyShot(s, n) {
  if (n === 1) return;
  if (n === 2) {
    s.phase = 'port';
    s.picked = 'CACAO';
    s.gold = 1060;
    s.heel = 20;
    s.speed = 7.8;
    s.cacao = 24;
    s.ballast = ballastFor(24); // 56
    s.windReads = 2;
    return;
  }
  if (n === 3) {
    applyShot(s, 2);
    s.phase = 'battle';
    s.gold = 2460; // prize banked for the sunk Saltpire sloop
    s.hull = 31;
    s.wind = 'W 18';
    s.windKt = 18;
    s.powder = 6;
    s.kills = 1;
    s.prizes = 1;
    s.ports = 2;
    s.portsVisited = 2;
    s.enemyHp = ENEMY_MAX_HP - VOLLEY_DMG; // 93
    s.enemyHull = Math.round((s.enemyHp / ENEMY_MAX_HP) * 100); // 42
    s.windReads = 3;
    s.dumped = true;
    s.dumpedCrates = 6;
    s.cacao = 18; // 24 − 6 dumped
    s.ballast = ballastFor(18); // 50
    s.heel = 9;
    s.speed = 8.4;
    s.reload = reloadFor(s); // 4.1
    s.boarded = 'grapple';
    return;
  }
  if (n === 4) {
    applyShot(s, 3);
    s.phase = 'tally';
    s.gold = LEDGER_FINAL; // 2860
    s.cacao = 0; // all 18 crates sold
    s.ballast = ballastFor(0); // 32, hold empty
    s.boarded = null;
  }
}

// Live keys. Enter walks the leg; 1/2/3 picks a card in port or a boarding
// move in battle; C dumps cargo in battle.
export function advance(s) {
  if (s.phase === 'sail') {
    s.phase = 'port';
    s.windReads = 2;
    return 'port';
  }
  if (s.phase === 'port') {
    s.phase = 'battle';
    s.gold += 1400; // prize for the sunk Saltpire sloop
    s.hull = 31;
    s.wind = 'W 18';
    s.windKt = 18;
    s.powder = 6;
    s.kills = 1;
    s.prizes = 1;
    s.ports = 2;
    s.enemyHp = ENEMY_MAX_HP - VOLLEY_DMG;
    s.enemyHull = Math.round((s.enemyHp / ENEMY_MAX_HP) * 100);
    s.windReads = 3;
    s.reload = reloadFor(s);
    return 'battle';
  }
  if (s.phase === 'battle') {
    s.phase = 'tally';
    s.gold += 640 - 240; // cargo sold, wages paid
    s.cacao = 0;
    s.ballast = ballastFor(0);
    s.boarded = null;
    return 'tally';
  }
  return s.phase;
}

export function pickCard(s, key) {
  if (s.phase !== 'port' || s.picked) return false;
  const card = PORT_CARDS.find((c) => c.key === key);
  if (!card) return false;
  s.picked = key;
  if (key === 'CACAO') {
    s.gold -= 180;
    s.cacao += 12;
    s.heel = 20;
    s.speed = 7.8;
    s.ballast = ballastFor(s.cacao);
  } else if (key === 'POWDER') {
    s.gold -= 140;
    s.powder += 8;
    s.heel = 17;
  } else if (key === 'CREW') {
    s.gold -= 200;
    s.crew.total += 6;
    s.crew.guns += 6;
    s.speed = 9.8;
  }
  s.reload = reloadFor(s);
  return true;
}

export function dumpCargo(s) {
  if (s.phase !== 'battle' || s.dumped) return false;
  s.dumped = true;
  s.dumpedCrates = 6;
  s.cacao -= 6;
  s.ballast = ballastFor(s.cacao); // 50
  s.heel = 9;
  s.speed = 8.4;
  return true;
}

export function board(s, move) {
  if (s.phase !== 'battle') return false;
  s.boarded = move; // 'grapple' | 'fire' | 'letgo'
  return true;
}
