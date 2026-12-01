// LANTERNDUSK herself: two masts, cream sails with shading, a brown hull
// with gold trim and gun ports, Ilsa at the stern, a lantern at the bow.
// The WHOLE ship — sails and hull together — rotates by the heel angle.
import { PALETTE } from './theme.js';

function sail(ctx, x, y, w, h, shade) {
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(x - w / 2, y - h / 2);
  ctx.lineTo(x + w / 2, y - h / 2);
  ctx.lineTo(x + w * 0.42, y + h / 2);
  ctx.lineTo(x - w * 0.42, y + h / 2);
  ctx.closePath();
  ctx.fillStyle = '#F2E6C9';
  ctx.fill();
  ctx.fillStyle = shade;
  ctx.beginPath();
  ctx.moveTo(x, y - h / 2);
  ctx.lineTo(x + w / 2, y - h / 2);
  ctx.lineTo(x + w * 0.42, y + h / 2);
  ctx.lineTo(x, y + h / 2);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#8A6D3B';
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(x - w / 2, y);
  ctx.lineTo(x + w / 2, y);
  ctx.stroke();
  ctx.restore();
}

export function drawShip(ctx, x, y, heelDeg, scale = 1) {
  const heel = (heelDeg * Math.PI) / 180;
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(heel);
  ctx.scale(scale, scale);
  // Hull: long curve, stern high on the left, bow low on the right.
  ctx.beginPath();
  ctx.moveTo(-285, -18);
  ctx.quadraticCurveTo(-290, 34, -215, 62);
  ctx.quadraticCurveTo(0, 88, 215, 58);
  ctx.quadraticCurveTo(288, 30, 292, -26);
  ctx.lineTo(262, -30);
  ctx.quadraticCurveTo(0, 44, -258, -24);
  ctx.closePath();
  ctx.fillStyle = '#4A2E14';
  ctx.fill();
  ctx.strokeStyle = '#2A1A08';
  ctx.lineWidth = 3;
  ctx.stroke();
  // Gold trim along the rail.
  ctx.beginPath();
  ctx.moveTo(-282, -20);
  ctx.quadraticCurveTo(0, 46, 288, -28);
  ctx.strokeStyle = PALETTE.gold;
  ctx.lineWidth = 4;
  ctx.stroke();
  // Gun ports.
  ctx.fillStyle = PALETTE.gold;
  for (let i = 0; i < 8; i++) {
    const px = -225 + i * 62;
    const py = 18 + Math.sin(i * 0.9) * 4;
    ctx.fillRect(px, py, 13, 13);
  }
  // Stern castle + captain Ilsa.
  ctx.fillStyle = '#3A2410';
  ctx.fillRect(-288, -62, 52, 48);
  ctx.fillStyle = '#2E4A7A';
  ctx.beginPath();
  ctx.arc(-258, -58, 11, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillRect(-266, -50, 16, 26);
  ctx.fillStyle = '#1E1408';
  ctx.fillRect(-270, -72, 24, 8);
  // Masts.
  ctx.strokeStyle = '#3A2410';
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.moveTo(-140, 10);
  ctx.lineTo(-140, -238);
  ctx.moveTo(120, 10);
  ctx.lineTo(120, -212);
  ctx.stroke();
  // Sails: main mast two, fore mast one.
  sail(ctx, -140, -196, 168, 92, 'rgba(120,90,40,0.28)');
  sail(ctx, -140, -96, 168, 92, 'rgba(120,90,40,0.22)');
  sail(ctx, 120, -168, 150, 88, 'rgba(120,90,40,0.28)');
  sail(ctx, 120, -76, 150, 84, 'rgba(120,90,40,0.22)');
  // Red pennants.
  ctx.fillStyle = PALETTE.crimson;
  ctx.beginPath();
  ctx.moveTo(-140, -238);
  ctx.lineTo(-108, -230);
  ctx.lineTo(-140, -220);
  ctx.closePath();
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(120, -212);
  ctx.lineTo(150, -204);
  ctx.lineTo(120, -194);
  ctx.closePath();
  ctx.fill();
  // Bowsprit + lantern at the bow.
  ctx.strokeStyle = '#3A2410';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(288, -24);
  ctx.lineTo(336, -52);
  ctx.stroke();
  ctx.fillStyle = PALETTE.gold;
  ctx.beginPath();
  ctx.arc(340, -54, 9, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
  // Screen-space bounding box of the rotated ship, for the probe.
  const corners = [
    [-300, -250], [300, -250], [300, 80], [-300, 80],
  ].map(([cx, cy]) => {
    const c = Math.cos(heel);
    const s = Math.sin(heel);
    return [x + (cx * c - cy * s) * scale, y + (cx * s + cy * c) * scale];
  });
  const xs = corners.map((p) => p[0]);
  const ys = corners.map((p) => p[1]);
  const minX = Math.min(...xs);
  const minY = Math.min(...ys);
  return {
    x: minX, y: minY,
    w: Math.max(...xs) - minX, h: Math.max(...ys) - minY,
    bow: [x + (300 * Math.cos(heel) - -30 * Math.sin(heel)) * scale,
      y + (300 * Math.sin(heel) + -30 * Math.cos(heel)) * scale],
  };
}
