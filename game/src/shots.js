// Shot selection only: ?shot=1..4 picks the phase to photograph. No
// drawing logic lives here; the phase renderers own every pixel.
export function parseShot() {
  const params = new URLSearchParams(window.location.search);
  const shot = params.get('shot') || '1';
  const seed = Number(params.get('seed') || '20261130');
  const phases = { 1: 'sail', 2: 'port', 3: 'battle', 4: 'tally' };
  return { shot, seed, phase: phases[shot] || 'sail' };
}
