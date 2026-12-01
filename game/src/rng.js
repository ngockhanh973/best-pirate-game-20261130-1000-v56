// rng.js — a tiny deterministic generator so a given seed always deals the
// same wind, the same drift and the same scatter. The game never needs a
// cryptographic source; it needs a repeatable one.

/** mulberry32: a small, fast, seedable PRNG. */
export function mulberry32(seed) {
  let a = seed >>> 0;
  return function next() {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** A range helper bound to a generator: rand(a, b) in [a, b). */
export function makeRange(rand) {
  return (a, b) => a + (b - a) * rand();
}

/** Pick one entry from a list using the generator. */
export function pick(rand, list) {
  return list[Math.floor(rand() * list.length)];
}

/** A deterministic shuffle (Fisher-Yates) driven by the generator. */
export function shuffle(rand, list) {
  const out = list.slice();
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    const t = out[i];
    out[i] = out[j];
    out[j] = t;
  }
  return out;
}
