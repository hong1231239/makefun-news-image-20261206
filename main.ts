// News-image entry for Sunday 6 December 2026 (Node 22, standard library only).
// The image is the entry.png beside this file; this program copies it to
// /output/entry.png (or $MAKEFUN_OUTPUT_DIR when set, for local runs).
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// The image is a whole 1024x1024 PNG, well under the 1 MiB cap, so the gate
// accepts it; copying the same file twice always writes the same bytes.

import { copyFileSync, mkdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
const src = new URL('./entry.png', import.meta.url);
copyFileSync(src, join(outDir, 'entry.png'));

// Local sanity check: the gate refuses a picture over 1 MiB or over
// 1024x1024, so report the copied file's size and IHDR dimensions here.
const bytes = statSync(src).size;
const head = readFileSync(src).subarray(0, 24);
const width = head.readUInt32BE(16);
const height = head.readUInt32BE(20);
console.error(`entry.png: ${bytes} bytes, ${width}x${height} pixels`);
if (bytes > 1048576 || width > 1024 || height > 1024) {
  console.error('entry.png is past the gate limits');
  process.exitCode = 1;
}
