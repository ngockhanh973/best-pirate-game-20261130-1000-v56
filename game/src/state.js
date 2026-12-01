// state.js — TIDEWRAKE v64: the leg. One leg, four phases (sail, port,
// battle, tally), every number the four shots show, and the keys that move
// the leg forward. No number in a shot is invented: each one comes from
// this file, and the staged shots below are the exact canon the probe
// reconciles against the live path.
(function (global) {
  'use strict';
  function base() {
    return {
      phase: 'sail', day: 4, leg: 2, gold: 1240, hull: 100, heel: 14,
      ballast: 44, wind: 'NW 14', windKt: 14, speed: 9.2, reload: 3.6,
      kills: 0, ports: 1, cacao: 12, powderVolleys: 8,
      crew: { total: 24, sails: 8, guns: 10, repair: 6, morale: 70, victuals: 8.9, berths: 30 },
      enemyHull: 100, enemyName: 'FEN ROOK', windReads: 1,
      picked: null, dumped: false, boarded: null,
      quests: 3, seaLords: 1, isles: 2, captains: 1, commissions: 9, treasures: 2, map: 2, prizes: 0
    };
  }
  // Staged shot states: the exact canon each submitted shot shows.
  function staged(n) {
    var s = base();
    if (n === 1) return s; // sail, leg start
    if (n === 2) { // port, after picking CACAO
      s.phase = 'port'; s.gold = 1060; s.heel = 20; s.ballast = 56; s.cacao = 24;
      s.speed = 7.8; s.windReads = 2; s.picked = 'CACAO'; return s;
    }
    if (n === 3) { // battle, after the dump: heel 9, ballast 50, cacao 18
      s.phase = 'battle'; s.gold = 2460; s.hull = 31; s.heel = 9; s.ballast = 50;
      s.wind = 'W 18'; s.windKt = 18; s.reload = 4.1; s.kills = 1; s.ports = 2;
      s.cacao = 18; s.powderVolleys = 6; s.enemyHull = 42; s.speed = 8.4;
      s.windReads = 3; s.picked = 'CACAO'; s.dumped = true; s.prizes = 1; return s;
    }
    // tally
    s.phase = 'tally'; s.gold = 2860; s.hull = 31; s.heel = 9; s.ballast = 32;
    s.wind = 'W 18'; s.windKt = 18; s.reload = 4.1; s.kills = 1; s.ports = 2;
    s.cacao = 0; s.powderVolleys = 6; s.enemyHull = 42; s.speed = 8.4;
    s.windReads = 3; s.picked = 'CACAO'; s.dumped = true; s.prizes = 1; return s;
  }
  // Live transitions, driven by real keys.
  function toPort(s) { s.phase = 'port'; s.windReads = 2; }
  function pick(s, i) {
    if (s.phase !== 'port' || s.picked) return;
    if (i === 1) { s.picked = 'CACAO'; s.gold -= 180; s.heel = 20; s.speed = 7.8; s.ballast = 56; s.cacao = 24; }
    else if (i === 2) { s.picked = 'POWDER'; s.gold -= 140; s.reload = 2.6; s.heel = 17; }
    else if (i === 3) { s.picked = 'CREW'; s.gold -= 200; s.reload = 3.1; s.speed = 9.8; s.crew.total = 30; }
  }
  function toBattle(s) {
    s.phase = 'battle'; s.gold += 1400; s.hull = 31; s.wind = 'W 18'; s.windKt = 18;
    s.ports = 2; s.reload = 4.1; s.kills = 1; s.enemyHull = 42; s.windReads = 3;
    s.powderVolleys = 6; s.prizes = 1; // closing the range costs 2 volleys
  }
  function dump(s) {
    if (s.phase !== 'battle' || s.dumped) return;
    s.dumped = true; s.heel = 9; s.ballast = 50; s.cacao = 18; s.speed = 8.4;
  }
  function board(s, i) {
    if (s.phase !== 'battle') return;
    s.boarded = i === 1 ? 'grapple' : i === 2 ? 'fire' : 'letgo';
  }
  function toTally(s) {
    s.phase = 'tally'; s.gold += 400; s.cacao = 0; s.ballast = 32; // +640 cargo -240 wages
  }
  function advance(s) {
    if (s.phase === 'sail') toPort(s);
    else if (s.phase === 'port') toBattle(s);
    else if (s.phase === 'battle') toTally(s);
    else { var n = base(); n.leg = s.leg + 1; return n; }
    return s;
  }
  global.TW_STATE = { base: base, staged: staged, toPort: toPort, pick: pick, toBattle: toBattle, dump: dump, board: board, toTally: toTally, advance: advance };
})(window);
