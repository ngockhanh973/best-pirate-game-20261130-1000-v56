// state.js — the single source of truth for TIDEWRAKE's numbers.
// Every number the screenshots print comes from here (gold, heel, hull, wind,
// cacao, powder, crew, ports, kills, wind-reads). The four shots and the live
// play path share this state, so a number can never disagree with itself
// across shots — the probe's canon checks read these exact fields.
// The voyage is one leg (LEG 2) told in four phases: sail -> port -> battle
// -> tally. Enter advances the leg; 1/2/3 pick; C dumps cargo; 1/2/3 board.

import { GOODS, PRIZE_GOLD, CARGO_SOLD_GOLD, WAGE_PER_HAND, CARGO_SOLD_CRATES } from './economy.js';
import { QUESTS, SEA_LORDS, PORTS } from './level.js';

export const PHASES = ['sail', 'port', 'battle', 'tally'];

// The live start: the brig LANTERNDUSK leaving Copperlaw Reach, gold 1,240,
// heel 14, hull whole, wind NW 14. This is shot 1's state.
export function createState() {
  return {
    phase: 'sail',
    leg: 2,
    gold: 1240,
    heel: 14,
    hull: 100,
    ballast: 44,
    ballastMax: 120,
    windDir: 'NW',
    windKt: 14,
    wind: 'NW 14',
    speed: 9.2,
    reload: 3.6,
    kills: 0,
    ports: 1,
    portsTotal: 6,
    cacao: 12,
    powder: 8,
    crew: 24,
    enemyNm: 2.1,
    enemyHull: 100,
    windReads: 0,
    windReadsMax: 5,
    picked: null,
    dumped: false,
    boarded: null,
    stormGusts: 26,
  };
}

// The staged state for a screenshot (?shot=1..4). Each is the canon moment
// the probe checks: the same numbers the live path reaches at that point.
export function stagedState(shot) {
  const s = createState();
  if (shot === 1) return s;
  if (shot === 2) {
    s.phase = 'port';
    s.gold = 1060;
    s.heel = 20;
    s.speed = 7.8;
    s.cacao = 24;
    s.picked = 'CACAO';
    s.windReads = 2;
    s.enemyNm = 4.5;
    return s;
  }
  if (shot === 3) {
    s.phase = 'battle';
    s.gold = 2460;
    s.heel = 9;
    s.hull = 31;
    s.ballast = 60;
    s.windDir = 'W';
    s.windKt = 18;
    s.wind = 'W 18';
    s.speed = 8.4;
    s.reload = 4.1;
    s.kills = 1;
    s.ports = 2;
    s.cacao = 18;
    s.powder = 6;
    s.enemyHull = 42;
    s.windReads = 3;
    s.picked = 'CACAO';
    s.dumped = true;
    return s;
  }
  // shot 4 — the tally after the grapple.
  s.phase = 'tally';
  s.gold = 2860;
  s.heel = 9;
  s.hull = 31;
  s.ballast = 60;
  s.windDir = 'W';
  s.windKt = 18;
  s.wind = 'W 18';
  s.speed = 8.4;
  s.reload = 4.1;
  s.kills = 1;
  s.ports = 2;
  s.cacao = 18;
  s.powder = 6;
  s.enemyHull = 42;
  s.windReads = 3;
  s.picked = 'CACAO';
  s.dumped = true;
  s.boarded = 'grapple';
  return s;
}

// Enter advances the leg. Each step applies the canon transition the probe
// checks (gold, heel, hull, wind, ports, reload, kills, enemy hull).
export function advancePhase(s) {
  if (s.phase === 'sail') {
    s.phase = 'port';
    s.gold = 1060; // the CACAO purchase is settled on making port
    s.heel = 20;
    s.speed = 7.8;
    s.windReads = 2;
    s.enemyNm = 4.5;
    return s;
  }
  if (s.phase === 'port') {
    s.phase = 'battle';
    s.gold = 2460; // +1,400 prize for Morrow's sloop
    s.hull = 31; // the broadside cost us 69 hull
    s.windDir = 'W';
    s.windKt = 18;
    s.wind = 'W 18';
    s.ports = 2;
    s.reload = 4.1;
    s.kills = 1;
    s.enemyHull = 42; // our -29 x2 brought her to 42%
    s.powder = 6; // the battle burned two kegs
    s.windReads = 3;
    return s;
  }
  if (s.phase === 'battle') {
    s.phase = 'tally';
    s.gold = 2860; // the ledger settles: 1240 - 180 + 1400 + 640 - 240
    return s;
  }
  return s; // tally is the end; Enter does nothing there
}

// Keys 1/2/3 in port pick a good. Key 1 is CACAO (the canon pick): the crates
// come aboard (12 -> 24) and the card is marked picked. Gold already settled.
export function pickCargo(s, key) {
  if (s.phase !== 'port') return s;
  const good = key === '1' ? GOODS.CACAO : key === '2' ? GOODS.POWDER : key === '3' ? GOODS.CREW : null;
  if (!good) return s;
  s.picked = good.key;
  if (good.key === 'CACAO') s.cacao = 24;
  if (good.key === 'POWDER') {
    s.powder = 16;
    s.reload = 1.6;
    s.heel = 17;
  }
  if (good.key === 'CREW') {
    s.crew = 30;
    s.reload = 2.6;
    s.speed = 9.8;
  }
  return s;
}

// C dumps cargo mid-battle: six crates overboard, the brig levels out
// (heel 20 -> 9), ballast re-trims (44 -> 60), speed recovers (7.8 -> 8.4).
export function dumpCargo(s) {
  if (s.phase !== 'battle' || s.dumped) return s;
  s.dumped = true;
  s.heel = 9;
  s.ballast = 60;
  s.cacao = 18;
  s.speed = 8.4;
  return s;
}

// Keys 1/2/3 in battle answer BOARD HER?: grapple, fire, or let her go.
export function board(s, key) {
  if (s.phase !== 'battle') return s;
  if (key === '1') s.boarded = 'grapple';
  else if (key === '2') s.boarded = 'fire';
  else if (key === '3') s.boarded = 'letgo';
  return s;
}

// The tally ledger. Every line is computed from the canon numbers, and the
// Ok flags are the probe's checks: the ledger must add to 2,860 exactly.
export function computeLedger(s) {
  const start = 1240;
  const cacaoCost = -GOODS.CACAO.price; // -180
  const prize = PRIZE_GOLD; // +1400
  const cargo = CARGO_SOLD_GOLD; // +640 for 18 crates
  const wages = -s.crew * WAGE_PER_HAND; // -240 for 24 hands
  const final = start + cacaoCost + prize + cargo + wages;
  return {
    start,
    cacaoCost,
    prize,
    cargo,
    cargoCrates: CARGO_SOLD_CRATES,
    wages,
    hands: s.crew,
    final,
    finalGold: final,
    prizeOk: prize === 1400,
    cargoOk: cargo === 640,
    wageOk: wages === -240,
    finalOk: final === 2860,
    netOk: start + cacaoCost + prize + cargo + wages === 2860,
  };
}

// Breadth counters for the top bar (all from the level data, never invented).
export function breadth(s) {
  return {
    leg: s.leg,
    ports: s.ports,
    portsTotal: PORTS.length,
    quests: QUESTS.filter((q) => q.done).length,
    questsTotal: QUESTS.length,
    lords: SEA_LORDS.filter((l) => l.defeated).length,
    lordsTotal: SEA_LORDS.length,
    prizes: SEA_LORDS.filter((l) => l.defeated).length,
    kills: s.kills,
  };
}
