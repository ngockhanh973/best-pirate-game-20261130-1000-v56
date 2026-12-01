// The probe handle: live state, layout boxes and the canon checks the
// smoke/probe scripts assert against. The renderer reads the same objects
// the probe reports, so drawing code and assertion cannot disagree.
import { CANON, SHIP_NAME } from './state.js';
import { checkLedger } from './economy.js';
import { heelFromBallast, arcBendPx } from './wind.js';
import { goalReachable } from './level.js';
import { PALETTE } from './theme.js';
import { ARC_OUTER, ARC_INNER } from './arc.js';
import { COMPASS_DIAMETER } from './compass.js';

export function buildProbe(game) {
  const { state, layout, sloop, camera, feel } = game;
  const shipDiag = layout.ship
    ? Math.round(Math.hypot(layout.ship.w, layout.ship.h)) : 0;
  return {
    phase: state.phase,
    ship: SHIP_NAME,
    gold: state.gold,
    hull: state.hull,
    heel: state.heel,
    ballast: state.ballast,
    ballastPct: state.ballastPct,
    windReads: state.windReads,
    sloopState: sloop.state,
    sloopDistNm: Math.round(sloop.distNm * 10) / 10,
    camera: { x: Math.round(camera.x), y: Math.round(camera.y) },
    trauma: Math.round(feel.trauma * 100) / 100,
    shipDiagonalPx: shipDiag,
    headlinePx: layout.headline ? Math.round(layout.headline.h) : 0,
    compassDiameterPx: layout.compass ? layout.compass.diameter : COMPASS_DIAMETER,
    arcOuterPx: ARC_OUTER,
    arcInnerPx: ARC_INNER,
    layout,
    canon: {
      ledger: checkLedger(),
      heelFromBallast44: heelFromBallast(44, 14),
      heelFromBallast60: heelFromBallast(60, 18),
      arcBendHeel14: arcBendPx(14),
      arcBendHeel20: arcBendPx(20),
      routeReachable: goalReachable('COPPERLAW', 'SALTPIRE'),
      finalGold: CANON.goldFinal,
    },
    visualContract() {
      return {
        palette: { ...PALETTE },
        hud: { shipCard: layout.shipCard, statCard: layout.statCard, bottomBar: layout.bottomBar },
        chart: layout.chart,
        compass: layout.compass,
      };
    },
  };
}
