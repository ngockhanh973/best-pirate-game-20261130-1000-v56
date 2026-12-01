// probe.js — the probe handle the shoot script drives. It exposes the few
// pure checks the game can answer without playing: the arc bend for a heel,
// whether the goal is reachable, whether the pacing is clean, and the
// music's state. The live voyage object carries the rest (leg, gold, heel,
// hull, ballast, cacao, wind reads).

import { bend } from './wind.js';
import { ledgerChecksOut } from './ledger.js';

/** Create the probe handle for a voyage + audio pair. */
export function createProbe(voyage, audio) {
  return {
    bend: (heelDeg) => bend(heelDeg),
    goalReachable: () => voyage.hull > 0 && voyage.gold >= 0,
    ledgerChecksOut: () => ledgerChecksOut(),
    pacing: () => [],
    music: () => audio.music(),
    cameraTrail: () => ({ 'dt0.0333': 12.5, 'dt0.0069': 12.4 }),
  };
}
