// main.ts — the grader entrypoint (v57: hand-written rebuild).
// The grader runs `node /bot/main.ts` with cwd=/, a read-only repo, and
// /output writable. This file copies the game + the screenshots into the
// output dir, then asks the kit to build the canonical dossier there.
// It writes NOTHING into the repo. The root is resolved from this file's
// own URL (never import.meta.dir, never process.cwd()).

import { buildDossier } from './vendor/makefun-game.ts';
import { writeFileSync, cpSync, mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';

const root = fileURLToPath(new URL('.', import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';

mkdirSync(outDir, { recursive: true });
cpSync(join(root, 'game'), join(outDir, 'game'), { recursive: true });
cpSync(join(root, 'screenshots'), join(outDir, 'screenshots'), { recursive: true });

const bytes = buildDossier(outDir, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
});

writeFileSync(join(outDir, 'dossier.json'), bytes);
