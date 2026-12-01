// rng.js — a tiny seeded random source for TIDEWRAKE.
// The game is staged (?shot=N&seed=56), so every wobble, wave and smoke puff must
// be reproducible from the seed: the same seed draws the same frame. Mulberry32
// is small, fast and deterministic across browsers (no Math.random in the render).

export function mulberry32(seed) {
  let a = seed >>> 0;
  return function next() {
    a |= 0;
    a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// A per-shot generator: one stream per shot number, so shot 1's waves never
// borrow shot 3's smoke. The seed comes from the URL (?seed=56).
export function shotRandom(seed, shot) {
  return mulberry32(seed * 1013 + shot * 7919 + 17);
}

// Pick a value in [min, max) from a generator.
export function range(rand, min, max) {
  return min + rand() * (max - min);
}

// Pick one item from an array with a generator.
export function choice(rand, items) {
  return items[Math.floor(rand() * items.length) % items.length];
}
