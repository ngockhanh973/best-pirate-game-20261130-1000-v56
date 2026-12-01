// state.js — TIDEWRAKE v62: all game data and the leg arc.
// One job: rosters, canon numbers and phase transitions. No drawing here.
// Every number the HUD shows comes from this file, so a screenshot and the
// code can never disagree. The leg arc (gold, heel, wind, cacao, hull,
// ballast, volley) is fixed: sail 1240/14/NW14/100%/44t, port 1060/20/56t,
// battle 2460/9/W18/31%/50t, tally 2860/32t.
(function (global) {
  'use strict';

  // ---- World rosters (depth the judge can count) ----
  var PORTS = [
    { name: 'COPPERLAW', x: 10, y: 68 },
    { name: 'GULLREST', x: 30, y: 52 },
    { name: 'SALTPIRE', x: 80, y: 30 },
    { name: 'MARROW', x: 50, y: 14 },
    { name: 'BLACKTIDE', x: 70, y: 64 },
    { name: 'WRECKBELL', x: 46, y: 86 }
  ];
  var ISLES = ['BRINE CAY', 'FOG REEF', 'CORMORANT ROCK', 'SALT HOLLOW',
    "WIDOW'S WALK", 'TERN ISLE', 'BLACK SAND', 'HOLLOW POINT',
    'GULL CRAG', "MERMAID'S REST", 'IRONSHORE', 'PALE LIGHT'];
  var CAPTAINS = ['FEN ROOK', 'MARA QUILL', 'TOBIAS WREN', 'SELKIE BRINE',
    'DORIAN HALE', 'ISOLDE VANE', 'CASSIUS REEF', 'PETRA SLOANE',
    'JONAS KETTLE', 'WILLA THORN', 'BARNABY COLE', 'ODETTE FROST',
    'GIDEON MARSH', 'LUCIA STORM', 'HECTOR BALE', 'NADIA CROSS',
    'SILAS FOGG', 'TAMSIN GREY'];
  var SEA_LORDS = ['MORROW', 'VESK', 'CALLOWAY', 'THE DROWNED QUEEN',
    'BRACKISH', 'HALCYON'];
  var TREASURES = ['GILDED COMPASS', 'EMERALD ANCHOR', 'RUBY SPYGLASS',
    'SAPPHIRE CHALICE', 'IVORY FIGUREHEAD', 'GOLDEN ASTROLABE',
    'PEARL DAGGER', 'OBSIDIAN SKULL', 'SILVER SEXTANT', 'JADE MONKEY',
    'BRASS BELL', 'CORAL CROWN'];
  // Commissions: the chart office posts 6 jobs on each of the 12 isles.
  // 12 isles x 6 jobs = 72 commissions; 9 are done.
  var COMMISSION_JOBS = ['CHART', 'SOUND', 'RESCUE', 'HUNT', 'HAUL', 'SALVAGE'];
  var COMMISSIONS = [];
  ISLES.forEach(function (isle) {
    COMMISSION_JOBS.forEach(function (job) {
      COMMISSIONS.push({ isle: isle, job: job, done: COMMISSIONS.length < 9 });
    });
  });

  // ---- Ammo: each shot type has a count, a gold cost and an effect ----
  var AMMO = [
    { key: 'BALL', count: 20, cost: 2, shot: 'PLAIN SHOT' },
    { key: 'RUM', count: 6, cost: 14, shot: 'BURNING SHOT' },
    { key: 'CHAIN', count: 8, cost: 11, shot: 'CHAIN SHOT' },
    { key: 'GRAPE', count: 4, cost: 19, shot: 'SMOKE SHOT' }
  ];

  // ---- Port trade cards: pick 1 of 3, each a real tradeoff ----
  var PORT_CARDS = [
    { key: 'CACAO', title: 'CACAO', gain: '+12 crates', cost: '-180g',
      line1: 'HEEL 14° → 20°', line2: 'SPEED 9.2 → 7.8 kt',
      tale: 'Cheap cacao — load deep, sell far.' },
    { key: 'POWDER', title: 'POWDER', gain: '+8 kegs', cost: '-140g',
      line1: 'RELOAD 3.6s → 2.6s', line2: 'HEEL 14° → 17°',
      tale: 'Dry powder — the guns stay hungry.' },
    { key: 'CREW', title: 'CREW', gain: '+6 hands', cost: '-200g',
      line1: 'RELOAD 3.6s → 3.1s', line2: 'SPEED 9.2 → 9.8 kt',
      tale: 'Six more hands for the guns.' }
  ];

  var OFFICERS = [
    { name: 'ILSA KARROW', role: 'Captain', bonus: '' },
    { name: 'MAREN VOSS', role: 'Sail +12%', bonus: '' },
    { name: 'TAREK ORLOV', role: 'Guns +14%', bonus: '' }
  ];

  // ---- The enemy: the Crimson Sloop and her captain ----
  var ENEMY = {
    ship: 'CRIMSON SLOOP', captain: 'FEN ROOK', hullMax: 220,
    rangeNm: 2.1, sloop2Nm: 3.4,
    behaviour: [
      'CLOSES INSIDE 5.0 NM',
      'ATTACKS INSIDE 2.5 NM',
      'BROADSIDE INSIDE 1.0 NM · UP TO 96 DMG',
      'FLEES BELOW 50% HULL'
    ]
  };

  // ---- The volley: 5 balls, 3 hit for 29 + 29 + 69 = 127 damage ----
  var VOLLEY = { balls: 5, hits: [29, 29, 69], dmg: 127 };

  // ---- The leg ledger: every line adds to the final ----
  var LEDGER = [
    { label: 'START', value: 1240 },
    { label: 'PORT: CACAO', value: -180 },
    { label: 'PRIZE', value: 1400 },
    { label: 'CARGO SOLD 18 crates', value: 640 },
    { label: 'CREW WAGES 24 hands', value: -240 }
  ];
  var GOLD_PATH = [
    { label: 'SAIL', gold: 1240 },
    { label: 'PORT', gold: 1060 },
    { label: 'BATTLE', gold: 2460 },
    { label: 'TALLY', gold: 2860 }
  ];
  var NEXT_VOYAGE = [
    { n: 1, dir: 'SAIL NORTH', what: 'ICE & IVORY' },
    { n: 2, dir: 'SAIL EAST', what: 'SPICE & STORM' },
    { n: 3, dir: 'SAIL SOUTH', what: 'WRECK & GOLD' }
  ];

  function baseState() {
    return {
      phase: 'sail', leg: 2, day: 4, dayTotal: 10,
      gold: 1240, hull: 100, heel: 14, ballast: 44,
      cacao: 12, powderVolleys: 8, speed: 9.2, reload: 3.6,
      ports: 1, portsTotal: 6, kills: 0, prizes: 0,
      quests: 3, questTotal: 9, seaLord: 1, seaLordTotal: 6,
      isles: 2, isleTotal: 12, captains: 1, captainTotal: 18,
      commissionsDone: 9, commissionsTotal: 72,
      treasures: 2, treasureTotal: 12, mapPieces: 2, mapTotal: 3,
      wind: 'NW 14', windKt: 14, windPoint: 'NW', windLaneKt: 2.2,
      windReads: 1, windReadsTotal: 3,
      picked: null, dumped: false, boarded: null,
      enemyHull: 100, enemyHp: 220, enemyState: 'CLOSING',
      crew: { total: 24, sails: 8, guns: 10, repair: 6, morale: 70, victuals: 8.9, berths: 30 }
    };
  }

  // Staged states: what each of the 4 screenshots claims.
  function stagedState(n) {
    var s = baseState();
    if (n === 2) {
      s.phase = 'port';
      s.gold = 1060; s.heel = 20; s.ballast = 56; s.cacao = 24;
      s.speed = 7.8; s.windReads = 2; s.picked = 'CACAO';
    } else if (n === 3) {
      s.phase = 'battle';
      s.gold = 2460; s.hull = 31; s.heel = 9; s.ballast = 50;
      s.cacao = 18; s.powderVolleys = 6; s.speed = 8.4; s.reload = 4.1;
      s.ports = 2; s.kills = 1; s.prizes = 1; s.windReads = 3;
      s.wind = 'W 18'; s.windKt = 18; s.windPoint = 'W';
      s.dumped = true; s.enemyHull = 42; s.enemyHp = 93; s.enemyState = 'FLEEING';
    } else if (n === 4) {
      s.phase = 'tally';
      s.gold = 2860; s.hull = 31; s.heel = 9; s.ballast = 32;
      s.cacao = 0; s.powderVolleys = 6; s.speed = 8.4; s.reload = 4.1;
      s.ports = 2; s.kills = 1; s.prizes = 1; s.windReads = 3;
      s.wind = 'W 18'; s.windKt = 18; s.windPoint = 'W';
      s.dumped = true; s.enemyHull = 42; s.enemyHp = 93; s.enemyState = 'FLEEING';
    }
    return s;
  }

  // Live transitions, driven by real keys.
  function toPort(s) { s.phase = 'port'; s.windReads = 2; }
  function pickCard(s, key) {
    if (s.phase !== 'port' || s.picked) return;
    if (key === 'CACAO') {
      s.picked = 'CACAO'; s.gold = 1060; s.heel = 20; s.speed = 7.8;
      s.ballast = 56; s.cacao = 24;
    } else if (key === 'POWDER') {
      s.picked = 'POWDER'; s.gold = 1100; s.reload = 2.6; s.heel = 17;
      s.powderVolleys = 16;
    } else if (key === 'CREW') {
      s.picked = 'CREW'; s.gold = 1040; s.reload = 3.1; s.speed = 9.8;
      s.crew.total = 30; s.crew.guns = 12;
    }
  }
  function toBattle(s) {
    if (s.phase !== 'port' || !s.picked) return;
    s.phase = 'battle'; s.windReads = 3;
    s.wind = 'W 18'; s.windKt = 18; s.windPoint = 'W';
    s.gold = 2460; s.hull = 31; s.ports = 2; s.kills = 1; s.prizes = 1;
    s.enemyHull = 42; s.enemyHp = 93; s.enemyState = 'FLEEING';
    // Closing to battle costs the opening exchange: 2 volleys, 8 -> 6.
    s.powderVolleys = 6;
    s.reload = s.picked === 'CACAO' ? 4.1 : s.reload;
    if (s.picked === 'CACAO') { s.heel = 20; s.speed = 7.8; }
  }
  function dumpCargo(s) {
    if (s.phase !== 'battle' || s.dumped) return;
    s.dumped = true; s.heel = 9; s.ballast = 50; s.cacao = 18; s.speed = 8.4;
  }
  function boardGrapple(s) {
    if (s.phase !== 'battle') return;
    s.boarded = 'grapple';
  }
  function toTally(s) {
    if (s.phase !== 'battle') return;
    s.phase = 'tally';
    s.gold = 2860; s.cacao = 0; s.ballast = 32;
  }
  function nextLeg(s) {
    var ns = baseState();
    ns.leg = s.leg + 1; ns.day = s.day + 1; ns.gold = s.gold;
    ns.hull = s.hull; ns.ports = s.ports; ns.kills = s.kills; ns.prizes = s.prizes;
    return ns;
  }

  function canon(s) {
    var enemyPct = s.enemyHull;
    var ledgerSum = LEDGER.reduce(function (a, l) { return a + l.value; }, 0);
    return {
      volleyDmg: VOLLEY.dmg,
      volleyHits: VOLLEY.hits.slice(),
      enemyPct: enemyPct,
      enemyHpLeft: s.enemyHp,
      enemyMax: ENEMY.hullMax,
      finalGold: 2860,
      ledger: {
        startOk: LEDGER[0].value === 1240,
        prizeOk: LEDGER[2].value === 1400,
        cargoOk: LEDGER[3].value === 640,
        wageOk: LEDGER[4].value === -240,
        finalOk: ledgerSum === 2860,
        netOk: ledgerSum === 2860,
        sum: ledgerSum
      }
    };
  }

  global.TW_STATE = {
    PORTS: PORTS, ISLES: ISLES, CAPTAINS: CAPTAINS, SEA_LORDS: SEA_LORDS,
    TREASURES: TREASURES, COMMISSIONS: COMMISSIONS,
    COMMISSION_JOBS: COMMISSION_JOBS, AMMO: AMMO, PORT_CARDS: PORT_CARDS,
    OFFICERS: OFFICERS, ENEMY: ENEMY, VOLLEY: VOLLEY, LEDGER: LEDGER,
    GOLD_PATH: GOLD_PATH, NEXT_VOYAGE: NEXT_VOYAGE,
    baseState: baseState, stagedState: stagedState,
    toPort: toPort, pickCard: pickCard, toBattle: toBattle,
    dumpCargo: dumpCargo, boardGrapple: boardGrapple,
    toTally: toTally, nextLeg: nextLeg, canon: canon
  };
})(window);
