// storm.js — the storm that chases the leg (the visible threat).
// The storm is a system with a direction, a gust and a rain: it blows from
// the NE at 26 kt, it is the red banner on shots 1-2 ("STORM AHEAD" /
// "STORM BREWING NE"), and its rain slants across shot 3. The leg's name
// ("THROUGH THE STORM") is the storm: you outrun it by dumping cargo.

export const STORM = {
  dir: 'NE',
  gustsKt: 26,
  rain: 0.55, // battle rain density 0..1
};

// The storm banner per phase (the red pill under the headline).
export function stormBanner(state) {
  if (state.phase === 'sail') return 'STORM AHEAD — GUSTS 26 kt';
  if (state.phase === 'port') return 'STORM BREWING NE — GUSTS 26 kt';
  if (state.phase === 'battle') return 'STORM GUST 26 kt';
  return 'LEG 2 — THROUGH THE STORM';
}

// Rain streaks for the battle: slanted lines, seeded so the staged shot is
// identical every run. Returns an array of {x, y, len, tilt}.
export function rainStreaks(rand, count, width, height) {
  const out = [];
  for (let i = 0; i < count; i++) {
    out.push({
      x: rand() * width,
      y: rand() * height,
      len: 14 + rand() * 22,
      tilt: 0.22 + rand() * 0.1,
    });
  }
  return out;
}

// Draw the rain over a scene (battle only). Thin, pale, slanted — it must
// read as weather, never as scratches over the ships.
export function drawRain(ctx, streaks) {
  ctx.save();
  ctx.strokeStyle = 'rgba(220, 235, 245, 0.35)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  for (const s of streaks) {
    ctx.moveTo(s.x, s.y);
    ctx.lineTo(s.x + s.len * s.tilt, s.y + s.len);
  }
  ctx.stroke();
  ctx.restore();
}
