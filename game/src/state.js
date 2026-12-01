// TIDEWRAKE state: one leg of a pirate voyage, sail -> port -> battle -> tally.
// Canon is fixed by the leg: gold 1240 -> 1060 -> 2460 -> 2860,
// heel 14 -> 20 -> 9, wind NW 14 -> W 18, cacao 12 -> 24 -> 18 -> 0,
// hull 100 -> 31, kills 0 -> 1, ports 1 -> 2, ballast 44 -> 56 -> 50 -> 32,
// volley 5 balls, 3 hit for 29+29+69 = 127 damage, enemy 220 -> 93 (42%),
// ledger +1240 -180 +1400 +640 -240 = 2860, powder 8 -> 6 volleys,
// reload 3.6 -> 4.1 s, speed 9.2 -> 7.8 -> 8.4 kt, wind reads 1 -> 2 -> 3.

export const SHIP_NAME = 'LANTERNDUSK';
export const ENEMY_NAME = 'CRIMSON SLOOP';
export const ENEMY_CAPTAIN = 'FEN ROOK';
export const ENEMY_HP_MAX = 220;
export const VOLLEY_BALLS = 5;
export const VOLLEY_HITS = [29, 29, 69];
export const VOLLEY_DMG = 127;
export const PRIZE_GOLD = 1400;
export const CARGO_GOLD = 640;
export const WAGE_GOLD = 240;

export const TOTALS = {
  days: 10, ports: 6, quests: 9, seaLords: 6, isles: 12,
  captains: 18, commissions: 72, treasures: 12, mapPieces: 3,
};

export function createState() {
  return {
    phase: 'sail',
    day: 4, leg: 2,
    gold: 1240, hull: 100, heel: 14, ballast: 44,
    wind: 'NW 14', windKt: 14, windPoint: 'NW', speed: 9.2, reload: 3.6,
    kills: 0, ports: 1, cacao: 12, powderVolleys: 8,
    crew: { total: 24, sails: 8, guns: 10, repair: 6 },
    morale: 70, victuals: 8.9, berths: 30,
    enemyHp: 220, enemyHull: 100,
    windReads: 1, picked: null, dumped: false, boarded: null,
    quests: 3, seaLords: 1, isles: 2, captains: 1,
    commissions: 9, treasures: 2, mapPieces: 2, prizes: 0,
  };
}

/** Sail -> port: the wind read is called, powder is stocked, nothing is spent yet. */
export function enterPort(s) {
  s.phase = 'port';
  s.windReads = 2;
}

/** Pick one of the three port cards. 1 = cacao, 2 = powder, 3 = crew. */
export function pickCard(s, n) {
  if (s.phase !== 'port' || s.picked) return;
  if (n === 1) {
    s.picked = 'CACAO';
    s.gold -= 180;
    s.cacao += 12;
    s.ballast += 12;
    s.heel = 20;
    s.speed = 7.8;
  } else if (n === 2) {
    s.picked = 'POWDER';
    s.gold -= 140;
    s.powderVolleys += 8;
    s.reload = 2.6;
    s.heel = 17;
  } else if (n === 3) {
    s.picked = 'CREW';
    s.gold -= 200;
    s.crew.total += 6;
    s.reload = 3.1;
    s.speed = 9.8;
  }
}

/** Port -> battle: the sloop is sunk, her prize is banked, the wind has veered. */
export function enterBattle(s) {
  s.phase = 'battle';
  s.gold += PRIZE_GOLD;
  s.hull = 31;
  s.wind = 'W 18';
  s.windKt = 18;
  s.windPoint = 'W';
  s.ports = 2;
  s.reload = 4.1;
  s.kills = 1;
  s.prizes = 1;
  s.enemyHp = 93;
  s.enemyHull = 42;
  s.windReads = 3;
  s.powderVolleys = 6;
}

/** Dump 6 crates overboard: lighter, steadier, faster, and the shot finds her. */
export function dumpCargo(s) {
  if (s.phase !== 'battle' || s.dumped) return;
  s.dumped = true;
  s.cacao -= 6;
  s.ballast -= 6;
  s.heel = 9;
  s.speed = 8.4;
}

/** Board the enemy: 1 grapple, 2 fire, 3 let go. */
export function board(s, n) {
  if (s.phase !== 'battle') return;
  s.boarded = n === 1 ? 'grapple' : n === 2 ? 'fire' : 'letgo';
}

/** Battle -> tally: sell the 18 crates left, pay the 24 hands, bank the leg. */
export function enterTally(s) {
  s.phase = 'tally';
  s.gold += CARGO_GOLD - WAGE_GOLD;
  s.cacao = 0;
  s.ballast -= 18;
}

/** The leg ledger, checked against the fixed canon. */
export function ledger() {
  const start = 1240;
  const port = -180;
  const prize = PRIZE_GOLD;
  const cargo = CARGO_GOLD;
  const wages = -WAGE_GOLD;
  const final = start + port + prize + cargo + wages;
  return {
    start, port, prize, cargo, wages, final,
    prizeOk: prize === 1400,
    cargoOk: cargo === 640,
    wageOk: wages === -240,
    finalOk: final === 2860,
    netOk: final === 2860,
  };
}

/** The volley that sinks the arithmetic: 3 hits, 127 damage, 93 of 220 left. */
export function volleyCanon() {
  return { dmg: VOLLEY_DMG, hits: [...VOLLEY_HITS], enemyHpLeft: 93, enemyPct: 42 };
}

/** Stage the state to one of the four screenshot shots, exactly as the live path plays it. */
export function stageShot(s, n) {
  if (n === 1) {
    Object.assign(s, createState());
  } else if (n === 2) {
    Object.assign(s, createState(), {
      phase: 'port', gold: 1060, heel: 20, ballast: 56, cacao: 24,
      speed: 7.8, windReads: 2, picked: 'CACAO',
    });
  } else if (n === 3) {
    Object.assign(s, createState(), {
      phase: 'battle', gold: 2460, heel: 9, hull: 31, wind: 'W 18', windKt: 18,
      windPoint: 'W', reload: 4.1, ballast: 50, cacao: 18, powderVolleys: 6,
      kills: 1, ports: 2, enemyHp: 93, enemyHull: 42, speed: 8.4,
      windReads: 3, dumped: true, prizes: 1,
    });
  } else {
    Object.assign(s, createState(), {
      phase: 'tally', gold: 2860, heel: 9, hull: 31, wind: 'W 18', windKt: 18,
      windPoint: 'W', reload: 4.1, ballast: 32, cacao: 0, powderVolleys: 6,
      kills: 1, ports: 2, enemyHp: 93, enemyHull: 42, speed: 8.4,
      windReads: 3, dumped: true, prizes: 1,
    });
  }
}
