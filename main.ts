// Statistik Indonesia — Submission Packager (Node 22 stdlib only)
// Copies static site files (app/) and rendered browser captures (screenshots/) into the
// target output directory, then generates a deterministic dossier.json via the vendored helper.

import { cpSync, existsSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const DOSSIER_LIMITS = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
};

function mirrorDirectory(sourceDir: string, targetDir: string): void {
  if (existsSync(targetDir)) {
    rmSync(targetDir, { recursive: true, force: true });
  }
  mkdirSync(targetDir, { recursive: true });
  if (existsSync(sourceDir)) {
    cpSync(sourceDir, targetDir, { recursive: true });
  }
}

function packageEntry(): void {
  const rootDir = dirname(fileURLToPath(import.meta.url));
  const outputDir = resolve(process.env.MAKEFUN_OUTPUT_DIR || '/output');

  mkdirSync(outputDir, { recursive: true });
  mirrorDirectory(join(rootDir, 'app'), join(outputDir, 'app'));
  mirrorDirectory(join(rootDir, 'screenshots'), join(outputDir, 'screenshots'));

  const dossierPayload = buildDossier(outputDir, DOSSIER_LIMITS);
  writeFileSync(join(outputDir, 'dossier.json'), dossierPayload);
}

packageEntry();
