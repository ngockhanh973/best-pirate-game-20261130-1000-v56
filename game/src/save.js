// Save v1: atomic by construction — write tmp, keep the old primary as
// .bak, then promote tmp to primary. A crash mid-save keeps a good file.
export const SAVE_VERSION = 1;

const KEY = 'lanterndusk-save-v1';
const TMP = `${KEY}.tmp`;
const BAK = `${KEY}.bak`;

export function captureSave(state) {
  return {
    version: SAVE_VERSION,
    phase: state.phase,
    gold: state.gold,
    hull: state.hull,
    cacao: state.cacao,
    powder: state.powder,
    crew: state.crew,
    ballast: state.ballast,
    ports: state.ports,
    kills: state.kills,
    seed: state.seed,
  };
}

export function writeSave(state) {
  try {
    const data = JSON.stringify(captureSave(state));
    localStorage.setItem(TMP, data);
    const old = localStorage.getItem(KEY);
    if (old) localStorage.setItem(BAK, old);
    localStorage.setItem(KEY, data);
    localStorage.removeItem(TMP);
    return true;
  } catch {
    return false;
  }
}

export function readSave() {
  try {
    const raw = localStorage.getItem(KEY) || localStorage.getItem(BAK);
    if (!raw) return null;
    const data = JSON.parse(raw);
    if (data.version > SAVE_VERSION) return null;
    if (data.version === SAVE_VERSION) return data;
    return null;
  } catch {
    try {
      const bak = localStorage.getItem(BAK);
      return bak ? JSON.parse(bak) : null;
    } catch {
      return null;
    }
  }
}
