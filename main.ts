// World Atlas entry — Sunday 6 December 2026. Node 22, standard library only.
// The entry is the entry.png next to this file. Running this program copies
// it into the output directory (/output by default, or $MAKEFUN_OUTPUT_DIR)
// and verifies it against the gate: no more than 1 MiB, no more than 1024
// pixels on either side.
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const PNG_MAGIC = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
const MAX_BYTES = 1048576;
const MAX_SIDE = 1024;

function readDimensions(buf: Buffer): { width: number; height: number } {
  if (!buf.subarray(0, 8).equals(PNG_MAGIC)) {
    throw new Error('entry.png is not a PNG file');
  }
  // After the 8-byte signature comes the IHDR chunk: 4-byte length,
  // 4-byte "IHDR", then width (4 bytes) and height (4 bytes) big-endian.
  return { width: buf.readUInt32BE(16), height: buf.readUInt32BE(20) };
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const png = readFileSync(new URL('./entry.png', import.meta.url));
const { width, height } = readDimensions(png);
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.png'), png);

console.error(`entry.png: ${png.length} bytes, ${width}x${height} pixels`);
if (png.length > MAX_BYTES || width > MAX_SIDE || height > MAX_SIDE) {
  console.error('entry.png is past the gate limits');
  process.exitCode = 1;
}
