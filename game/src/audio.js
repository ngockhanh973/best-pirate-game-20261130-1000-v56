// audio.js — sound, synthesized, no files. A WebAudio context starts on
// the first user gesture (a key or a click); a cannon is a short noise
// burst, a click is a blip, and the music is a low drone whose intensity
// follows the leg. Everything is guarded: if audio is unavailable the game
// plays silent and the probe still reads `started: false`.

/** Create the audio module (call ensure() from a user gesture). */
export function createAudio() {
  let ctx = null;
  let started = false;
  let intensity = 'SAIL';
  let drone = null;

  function ensure() {
    if (started) return true;
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return false;
      ctx = new AC();
      started = true;
      startDrone();
      return true;
    } catch {
      return false;
    }
  }

  function startDrone() {
    try {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.value = 55;
      gain.gain.value = 0.03;
      osc.connect(gain).connect(ctx.destination);
      osc.start();
      drone = { osc, gain };
    } catch {
      drone = null;
    }
  }

  function setIntensity(next) {
    intensity = next;
    if (drone) {
      try {
        drone.gain.gain.value = next === 'BATTLE' ? 0.06 : next === 'TALLY' ? 0.02 : 0.03;
        drone.osc.frequency.value = next === 'BATTLE' ? 65 : 55;
      } catch {
        /* silent */
      }
    }
  }

  function noiseBurst(dur = 0.35, volume = 0.25) {
    if (!ctx) return;
    try {
      const len = Math.floor(ctx.sampleRate * dur);
      const buf = ctx.createBuffer(1, len, ctx.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / len);
      const src = ctx.createBufferSource();
      src.buffer = buf;
      const gain = ctx.createGain();
      gain.gain.value = volume;
      src.connect(gain).connect(ctx.destination);
      src.start();
    } catch {
      /* silent */
    }
  }

  function blip(freq = 660, dur = 0.07) {
    if (!ctx) return;
    try {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.value = freq;
      gain.gain.value = 0.08;
      osc.connect(gain).connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + dur);
    } catch {
      /* silent */
    }
  }

  return {
    ensure,
    setIntensity,
    cannon: () => noiseBurst(0.4, 0.3),
    click: () => blip(660, 0.07),
    music: () => ({ started, intensity }),
  };
}
