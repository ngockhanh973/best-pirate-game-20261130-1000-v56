// Adaptive music on WebAudio: CALM 72 BPM at sea, BATTLE 96 BPM when the
// sloop closes, ducked -12 dB under cannon fire. No audio files: the tune
// is synthesized, so the game ships no network request and no asset.
export const BPM_CALM = 72;
export const BPM_BATTLE = 96;
export const DUCK_DB = -12;

const SCALE = [0, 3, 5, 7, 10, 12, 15];

export function makeAudio() {
  return { ctx: null, musicGain: null, mode: 'CALM', step: 0, nextAt: 0, duckUntil: 0 };
}

export function ensureAudio(audio) {
  if (audio.ctx) return true;
  try {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return false;
    audio.ctx = new AC();
    audio.musicGain = audio.ctx.createGain();
    audio.musicGain.gain.value = 0.16;
    audio.musicGain.connect(audio.ctx.destination);
    audio.nextAt = audio.ctx.currentTime + 0.1;
    return true;
  } catch {
    return false;
  }
}

export function setMode(audio, mode) {
  audio.mode = mode;
}

function duckGain(audio, now) {
  return now < audio.duckUntil ? Math.pow(10, DUCK_DB / 20) : 1;
}

export function duckMusic(audio) {
  if (audio.ctx) audio.duckUntil = audio.ctx.currentTime + 0.5;
}

export function stepAudio(audio, state) {
  if (!audio.ctx || audio.ctx.state !== 'running') return;
  const bpm = state.enemyState === 'CLOSING' || state.enemyState === 'ATTACK'
    ? BPM_BATTLE : BPM_CALM;
  setMode(audio, bpm === BPM_BATTLE ? 'BATTLE' : 'CALM');
  const beat = 60 / bpm / 2;
  const now = audio.ctx.currentTime;
  while (audio.nextAt < now + 0.15) {
    const deg = SCALE[audio.step % SCALE.length];
    const freq = 220 * Math.pow(2, deg / 12);
    const osc = audio.ctx.createOscillator();
    const g = audio.ctx.createGain();
    osc.type = audio.step % 4 === 0 ? 'triangle' : 'sine';
    osc.frequency.value = freq;
    g.gain.setValueAtTime(0.5 * duckGain(audio, audio.nextAt), audio.nextAt);
    g.gain.exponentialRampToValueAtTime(0.001, audio.nextAt + beat * 0.9);
    osc.connect(g);
    g.connect(audio.musicGain);
    osc.start(audio.nextAt);
    osc.stop(audio.nextAt + beat);
    audio.step += 1;
    audio.nextAt += beat;
  }
}
