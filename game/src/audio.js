// audio.js — the sound (created on a user gesture, never before).
// Browsers block audio until a gesture, so the context is created lazily
// by ensureAudio (called on M or on the first click/key). Everything here
// is a tiny oscillator blip — a click for a button, a low thump for a
// broadside. If audio is unavailable, every function is a no-op (the
// game never crashes for want of sound).

let audioCtx = null;

// Create (or resume) the audio context. Call on a user gesture.
export function ensureAudio() {
  try {
    if (!audioCtx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      audioCtx = new AC();
    }
    if (audioCtx.state === 'suspended') audioCtx.resume();
    return audioCtx;
  } catch (e) {
    return null;
  }
}

// A short blip at `freq` Hz for `dur` seconds (a button click).
export function blip(freq = 660, dur = 0.07, gain = 0.12) {
  const ctx = ensureAudio();
  if (!ctx) return;
  try {
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.value = freq;
    g.gain.setValueAtTime(gain, ctx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + dur);
    osc.connect(g);
    g.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + dur);
  } catch (e) {
    // Sound is never fatal.
  }
}

// The broadside thump: a low oscillator falling fast (a cannon, not a beep).
export function playFire() {
  const ctx = ensureAudio();
  if (!ctx) return;
  try {
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(120, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(40, ctx.currentTime + 0.25);
    g.gain.setValueAtTime(0.25, ctx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.3);
    osc.connect(g);
    g.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.3);
  } catch (e) {
    // Sound is never fatal.
  }
}
