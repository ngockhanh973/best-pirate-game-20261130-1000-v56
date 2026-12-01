// TIDEWRAKE v60 — probe: in-page validator for the shoot-probe contract.
// Runs after main.js; exposes window.__probeCheck(shot) -> { pass, errors }.
// It asserts the exact fields the external shoot-probe asserts, so a failure
// shows up in the page (not only in the screenshot script).
function canonErrs(s, shot) {
  const e = [];
  const need = (cond, msg) => { if (!cond) e.push(msg); };
  if (shot === 1) {
    need(s.gold === 1240, `shot1 gold ${s.gold} != 1240`);
    need(s.heel === 14, `shot1 heel ${s.heel} != 14`);
    need(s.hull === 100, `shot1 hull ${s.hull} != 100`);
    need(s.speed === 9.2, `shot1 speed ${s.speed} != 9.2`);
    need(s.windReads === 0, `shot1 windReads ${s.windReads} != 0`);
  }
  if (shot === 2) {
    need(s.gold === 1060, `shot2 gold ${s.gold} != 1060`);
    need(s.heel === 20, `shot2 heel ${s.heel} != 20`);
    need(s.speed === 7.8, `shot2 speed ${s.speed} != 7.8`);
    need(s.windReads === 2, `shot2 windReads ${s.windReads} != 2`);
    need(s.picked === 'CACAO', `shot2 picked ${s.picked} != CACAO`);
    need(s.cacao === 24, `shot2 cacao ${s.cacao} != 24`);
  }
  if (shot === 3) {
    need(s.gold === 2460, `shot3 gold ${s.gold} != 2460`);
    need(s.hull === 31, `shot3 hull ${s.hull} != 31`);
    need(s.wind === 'W 18', `shot3 wind ${s.wind} != W 18`);
    need(s.ports === 2, `shot3 ports ${s.ports} != 2`);
    need(s.reload === 4.1, `shot3 reload ${s.reload} != 4.1`);
    need(s.kills === 1, `shot3 kills ${s.kills} != 1`);
    need(s.enemyHull === 42, `shot3 enemyHull ${s.enemyHull} != 42`);
    need(s.heel === 9, `shot3 heel ${s.heel} != 9`);
    need(s.ballast === 60, `shot3 ballast ${s.ballast} != 60`);
    need(s.cacao === 18, `shot3 cacao ${s.cacao} != 18`);
    need(s.speed === 8.4, `shot3 speed ${s.speed} != 8.4`);
    need(s.boarded === 'grapple', `shot3 boarded ${s.boarded} != grapple`);
  }
  if (shot === 4) {
    need(s.gold === 2860, `shot4 gold ${s.gold} != 2860`);
    need(s.phase === 'tally', `shot4 phase ${s.phase} != tally`);
  }
  return e;
}

function layoutErrs(L, shot) {
  const e = [];
  const need = (cond, msg) => { if (!cond) e.push(msg); };
  const has = (v) => v !== undefined && v !== null;
  if (shot === 1) {
    need(has(L.ship) && L.ship.bow[0] === 367 && L.ship.bow[1] === 480, 'shot1 ship.bow != [367,480]');
    need(has(L.arc) && L.arc.muzzle[0] === 367 && L.arc.muzzle[1] === 480, 'shot1 arc.muzzle != [367,480]');
    need(has(L.behaviour), 'shot1 behaviour missing');
    need(has(L.bottomBar) && L.bottomBar.text.includes('BALLAST 44t'), 'shot1 bottomBar lacks BALLAST 44t');
    need(has(L.sloop2), 'shot1 sloop2 missing');
    need(has(L.headline) && L.headline.length > 0, 'shot1 headline missing');
    need(has(L.minimap), 'shot1 minimap missing');
    need(!has(L.island), 'shot1 island must be absent');
  }
  if (shot === 2) {
    need(has(L.bottomBar) && L.bottomBar.text.includes('HEEL 20'), 'shot2 bottomBar lacks HEEL 20');
    need(has(L.sloop2), 'shot2 sloop2 missing');
    need(has(L.officers), 'shot2 officers missing');
    need(Array.isArray(L.cards) && L.cards.length === 3, 'shot2 cards != 3');
  }
  if (shot === 3) {
    need(has(L.ship) && L.ship.bow[0] === 367 && L.ship.bow[1] === 507, 'shot3 ship.bow != [367,507]');
    need(has(L.arc) && L.arc.muzzle[0] === 367 && L.arc.muzzle[1] === 507, 'shot3 arc.muzzle != [367,507]');
    need(has(L.behaviour), 'shot3 behaviour missing');
    need(has(L.minus69) && L.minus69.x >= 800, `shot3 minus69.x ${L.minus69 && L.minus69.x} < 800`);
    need(has(L.shipPanel), 'shot3 shipPanel missing');
    need(has(L.board) && has(L.grapple) && has(L.fire) && has(L.letgo), 'shot3 board/grapple/fire/letgo missing');
    need(!has(L.sloop) && !has(L.sloop2), 'shot3 sloop/sloop2 must be absent');
  }
  if (shot === 4) {
    need(has(L.grade) && L.grade.w === 124, `shot4 grade.w ${L.grade && L.grade.w} != 124`);
  }
  return e;
}

window.__probeCheck = function (shot) {
  const g = window.__game && window.__game.game;
  const p = window.__probe;
  if (!g || !p) return { pass: false, errors: ['game/probe not ready'] };
  const errs = [];
  errs.push(...canonErrs(g.state, shot));
  errs.push(...layoutErrs(p.layout, shot));
  if (shot === 1 || shot === 3) {
    if (!(g.feel.shots && g.feel.shots.length > 0)) errs.push(`shot${shot} feel.shots empty`);
  }
  if (shot === 1 && !(p.headlinePx >= 80)) errs.push(`shot1 headlinePx ${p.headlinePx} < 80`);
  if (Math.abs(p.camera.x - 640) > 5 || Math.abs(p.camera.y - 400) > 5) errs.push(`camera (${p.camera.x},${p.camera.y}) != (640,400)`);
  return { pass: errs.length === 0, errors: errs };
};
