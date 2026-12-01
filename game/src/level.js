// The voyage is a room graph with a beat list: every leg is a room, every
// exit names what it needs, and goalReachable proves the route exists.
import { PORTS } from './state.js';

export const ROOMS = [
  { id: 'COPPERLAW', grant: 'cacao', exits: ['MARROW'] },
  { id: 'MARROW', grant: 'wind-read', exits: ['GULLREST', 'WRECKBELL'] },
  { id: 'GULLREST', grant: 'prize', exits: ['SALTPIRE', 'WRECKBELL'] },
  { id: 'SALTPIRE', grant: 'cargo-sale', exits: ['BLACKTIDE'] },
  { id: 'WRECKBELL', grant: 'sound', exits: ['BLACKTIDE'] },
  { id: 'BLACKTIDE', grant: 'escape', exits: [] },
];

export const BEATS = [
  { leg: 1, name: 'LEAVE COPPERLAW', need: 'cacao' },
  { leg: 2, name: 'THROUGH THE STORM', need: 'wind-read' },
  { leg: 3, name: 'SINK THE SLOOP', need: 'prize' },
];

export function goalReachable(from, to) {
  const seen = new Set([from]);
  const queue = [from];
  while (queue.length > 0) {
    const cur = queue.shift();
    if (cur === to) return true;
    const room = ROOMS.find((r) => r.id === cur);
    if (!room) continue;
    for (const next of room.exits) {
      if (!seen.has(next)) { seen.add(next); queue.push(next); }
    }
  }
  return false;
}

export function routePorts() {
  return ['COPPERLAW', 'MARROW', 'GULLREST', 'SALTPIRE'];
}

export function portByName(name) {
  return PORTS.find((p) => p.name === name);
}
