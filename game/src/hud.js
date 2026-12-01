// The common HUD shell: ship card top-left, stat card top-right, ballast
// bar along the bottom. Renderers add their own banners, pills and panels.
import { shipCard, statCard, bottomBar } from './panels.js';

export function drawHud(ctx, state, withBottom = true) {
  const layout = {};
  layout.shipCard = shipCard(ctx, state);
  layout.statCard = statCard(ctx, state);
  if (withBottom) layout.bottomBar = bottomBar(ctx, state);
  return layout;
}
