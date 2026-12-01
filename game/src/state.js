// state.js — the canonical numbers of one leg and the per-shot states.
// Every number on screen comes from here. Nothing on a HUD is invented:
// gold, heel, wind, cacao, hull, kills and ports all follow one leg of the
// voyage, SAIL -> PORT -> BATTLE -> TALLY, and the ledger in shot 4 adds up.

export const LEG = { SAIL: 1, PORT: 2, BATTLE: 3, TALLY: 4 };

export const CANON = {
  // Gold across the four shots: 1240 -> 1060 -> 2460 -> 2860.
  gold: { sail: 1240, port: 1060, battle: 2460, tally: 2860 },
  // Heel: the wind heels the ship 14 deg under sail, 20 deg loaded in port,
  // and dumping cargo brings her back to 9 deg for the battle.
  heel: { sail: 14, port: 20, battle: 9, tally: 9 },
  wind: { sail: 'NW', port: 'NW', battle: 'W', tally: 'W' },
  windSpeed: { sail: 14, port: 14, battle: 18, tally: 18 },
  cacao: { sail: 12, port: 24, battle: 18, tally: 18 },
  hull: { sail: 100, port: 100, battle: 31, tally: 31 },
  kills: { sail: 0, port: 0, battle: 1, tally: 1 },
  prizes: { sail: 0, port: 0, battle: 1, tally: 1 },
  ports: { sail: 1, port: 1, battle: 2, tally: 2 },
  portsTotal: 6,
  quests: 3,
  questsTotal: 9,
  seaLords: 1,
  seaLordsTotal: 6,
  isles: 2,
  islesTotal: 12,
  captains: 1,
  captainsTotal: 18,
  ballast: { sail: 44, port: 44, battle: 60, tally: 60 },
  ballastMax: 120,
  powder: { sail: 8, port: 8, battle: 6, tally: 6 },
  speed: { sail: 9.2, port: 7.8, battle: 8.4, tally: 8.4 },
  reload: { sail: 3.6, port: 3.6, battle: 4.1, tally: 4.1 },
  ballsPerVolley: 5,
  crewHands: 24,
  crew: { sails: 8, guns: 10, repair: 6 },
  // Ammo in the hold (HUD-only counts, shown on the guns line).
  ammo: { round: 20, rum: 6, chain: 8 },
  // The sea lord at the end of this leg and her bounty.
  seaLord: { name: 'MORROW', index: 1, total: 6, bountyGold: 2200 },
  // Progress of the current goal: how many sloops sunk of the one to sink.
  goalSloops: { done: 0, total: 1 },
  storm: { dir: 'NE', gusts: 26 },
  // Muzzle points measured from the paintings (the cannon mouth in each bg).
  muzzle: { sail: [367, 480], battle: [367, 507] },
  // Where the arc ends: the range rings in shot 1, the enemy hull in shot 3.
  arcTarget: { sail: [720, 330], battle: [1052, 548] },
  // Damage numbers in shot 3, anchored on the enemy hull.
  damage: { main: { value: -69, at: [1010, 500] }, extra: { value: -29, count: 2, at: [930, 465] } },
};

/** The full state of one shot, by number (1..4). */
export function shotState(shot) {
  const key = shot === 1 ? 'sail' : shot === 2 ? 'port' : shot === 3 ? 'battle' : 'tally';
  return {
    shot,
    leg: 2,
    legNo: 2,
    legName: key.toUpperCase(),
    ports: CANON.ports[key],
    portsTotal: CANON.portsTotal,
    quests: CANON.quests,
    questsTotal: CANON.questsTotal,
    seaLords: CANON.seaLords,
    seaLordsTotal: CANON.seaLordsTotal,
    isles: CANON.isles,
    islesTotal: CANON.islesTotal,
    captains: CANON.captains,
    captainsTotal: CANON.captainsTotal,
    prizes: CANON.prizes[key],
    kills: CANON.kills[key],
    gold: CANON.gold[key],
    hull: CANON.hull[key],
    heel: CANON.heel[key],
    wind: CANON.wind[key],
    windSpeed: CANON.windSpeed[key],
    cacao: CANON.cacao[key],
    ballast: CANON.ballast[key],
    ballastMax: CANON.ballastMax,
    powder: CANON.powder[key],
    speed: CANON.speed[key],
    reload: CANON.reload[key],
    ballsPerVolley: CANON.ballsPerVolley,
    crewHands: CANON.crewHands,
    storm: CANON.storm,
  };
}

/** A fresh live voyage: starts under sail and advances leg by leg. The
 *  live `leg` is the scene (1..4) the game renders; `legNo` stays 2, the
 *  leg of the voyage the breadth bar quotes. */
export function freshVoyage() {
  const s = shotState(1);
  return {
    ...s,
    leg: 1,
    windReads: 0,
    fired: 0,
    dumped: false,
    picked: null,
    best: null,
  };
}
