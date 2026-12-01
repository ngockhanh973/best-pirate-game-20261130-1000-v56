// level.js — the leg's charted world: six ports, nine quests, six sea
// lords, twelve isles and eighteen captains. The breadth bar quotes these
// totals; the chart plots the ports; the goal chain hunts the sea lord.

export const PORTS = [
  { name: 'COPPERLAW', isles: 1, note: 'Cacao and powder, cheap.' },
  { name: 'MARROW', isles: 2, note: 'A cay with two palms.' },
  { name: 'GULLREST', isles: 3, note: 'The lighthouse isle.' },
  { name: 'SALTPIRE', isles: 2, note: 'Salt and shot.' },
  { name: 'BLACKTIDE', isles: 2, note: 'A dark-water anchorage.' },
  { name: 'WRECKBELL', isles: 2, note: 'Bells under the water.' },
];

export const QUESTS = [
  { id: 1, name: 'Chart the Teeth', done: true },
  { id: 2, name: 'Sound the Gullrest road', done: true },
  { id: 3, name: 'Stock powder at Copperlaw', done: true },
  { id: 4, name: 'Sink the crimson sloop', done: false },
  { id: 5, name: 'Take Morrow', done: false },
  { id: 6, name: 'Raise two more isles', done: false },
  { id: 7, name: 'Dig the Saltpire treasure', done: false },
  { id: 8, name: 'Outrun the storm', done: false },
  { id: 9, name: 'Sail leg 3', done: false },
];

export const SEA_LORDS = [
  { name: 'MORROW', index: 1, bountyGold: 2200, status: 'HUNTING' },
  { name: 'RED TOLL', index: 2, bountyGold: 2200, status: 'LAIR FOUND' },
  { name: 'IRONHOOK', index: 3, bountyGold: 2600, status: 'UNSEEN' },
  { name: 'SORREL', index: 4, bountyGold: 3000, status: 'UNSEEN' },
  { name: 'GREY VERDICT', index: 5, bountyGold: 3400, status: 'UNSEEN' },
  { name: 'THE HOLLOW', index: 6, bountyGold: 4200, status: 'UNSEEN' },
];

/** How many quests are done (the breadth bar quotes 3 of 9). */
export function questsDone() {
  return QUESTS.filter((q) => q.done).length;
}
