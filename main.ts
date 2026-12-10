// one-whole-story-line
// Writes a single line — one complete tiny story — to entry.txt.
// Run with: node main.ts

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? join(here, 'output');

const LINE = "Every night she left the porch light on for the brother who never came home, and the night she finally turned it off, a car pulled into the driveway.";

mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), LINE, 'utf8');

// Read-back validation: the written file must be byte-identical to LINE.
const written = readFileSync(join(out, 'entry.txt'), 'utf8');
if (written !== LINE) {
  throw new Error(
    `entry.txt mismatch: expected ${LINE.length} characters, got ${written.length} characters`,
  );
}
