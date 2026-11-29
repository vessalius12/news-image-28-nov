// News image, 28 November 2026 — entry program (Node 22, standard library
// only, no network). The front page is entry.png beside this file, drawn in
// code by render.py; this program copies it to the output directory so the
// judge sees exactly those bytes. Run it twice and the bytes are identical.
//
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const SOURCE = new URL('./entry.png', import.meta.url);

mkdirSync(OUTPUT_DIR, { recursive: true });
copyFileSync(SOURCE, join(OUTPUT_DIR, 'entry.png'));

// Report what was copied, against the gate's limits, so a local run shows
// before submitting whether the picture is within them: at most 1 MiB and
// 1024 by 1024 pixels. The width and height come from the PNG's IHDR chunk.
const bytes = statSync(SOURCE).size;
const head = readFileSync(SOURCE).subarray(0, 24);
const width = head.readUInt32BE(16);
const height = head.readUInt32BE(20);
console.error(`entry.png: ${bytes.toLocaleString('en-US')} bytes, ${width}x${height} pixels`);
if (bytes > 1048576 || width > 1024 || height > 1024) {
  console.error('main.ts: entry.png is past the gate limits');
  process.exit(1);
}
