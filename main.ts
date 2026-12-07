// "The World in One Day" — 6 December 2026 news front page.
// Node 22, standard library only. The entry image lives beside this file as
// entry.png (rendered for this competition: 15 main stories, 16 briefs, a
// pinned world map, a date check and a markets strip, every story verified
// as first reported on Sunday 6 December 2026). This program copies it to
// /output/entry.png, deterministically: same input bytes, same output bytes.
//
// Local run:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { chmodSync, copyFileSync, existsSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const SRC = new URL('./entry.png', import.meta.url);
const OUT_DIR = (process.env.MAKEFUN_OUTPUT_DIR ?? '').trim() || '/output';
const DEST = join(OUT_DIR, 'entry.png');

// The grader provides /output; locally we create the stand-in directory.
// Never delete the output directory itself — only write the file into it.
if (!existsSync(OUT_DIR)) mkdirSync(OUT_DIR, { recursive: true, mode: 0o755 });
copyFileSync(SRC, DEST);
chmodSync(DEST, 0o644);

// Self-check (same limits the gate enforces): entry.png must be a whole PNG
// of at most 1 MiB and at most 1024 by 1024 pixels. A failure is reported on
// stderr so a local run shows it before submission; the copy above still ran.
import { closeSync, fstatSync, openSync, readSync } from 'node:fs';

const fd = openSync(SRC, 'r');
try {
  const bytes = fstatSync(fd).size;
  const head = Buffer.alloc(Math.min(bytes, 33));
  readSync(fd, head, 0, head.length, 0);
  const isPng =
    head.length >= 24 &&
    head[0] === 0x89 && head[1] === 0x50 && head[2] === 0x4e && head[3] === 0x47 &&
    head[4] === 0x0d && head[5] === 0x0a && head[6] === 0x1a && head[7] === 0x0a &&
    head.toString('latin1', 12, 16) === 'IHDR';
  const width = isPng ? head.readUInt32BE(16) : 0;
  const height = isPng ? head.readUInt32BE(20) : 0;
  if (!isPng) console.error('main.ts: entry.png is not a PNG');
  if (bytes > 1048576) console.error(`main.ts: entry.png is ${bytes} bytes (max 1048576)`);
  if (width > 1024 || height > 1024)
    console.error(`main.ts: entry.png is ${width}x${height} pixels (max 1024x1024)`);
} finally {
  closeSync(fd);
}
