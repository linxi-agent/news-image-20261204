// news-image-20261204 entry (Node 22, standard library only).
// The entry image is entry.png beside this file: a 1024x1024 front page
// summing up the world news of Friday 4 December 2026. The program copies
// it to /output/entry.png (MAKEFUN_OUTPUT_DIR stands in for /output
// outside the grader's container). The copy is byte-for-byte, so both
// grader runs write identical bytes.

import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
copyFileSync(new URL('./entry.png', import.meta.url), join(outDir, 'entry.png'));

// Local guardrail report: name any gate limit the picture is past (over
// 1 MiB, or a PNG frame over 1024x1024) on stderr. The copy above happens
// either way; the gate, not this program, refuses a picture past its
// limits, so a local run shows the problem before submission.
import { readFileSync } from 'node:fs';

const pic = readFileSync(new URL('./entry.png', import.meta.url));
const problems: string[] = [];
if (pic.length > 1048576) problems.push(`entry.png is ${pic.length} bytes (max 1048576)`);
const isPng = pic.length >= 24 && pic[0] === 0x89 && pic[1] === 0x50 && pic[2] === 0x4e && pic[3] === 0x47;
if (isPng) {
  const w = pic.readUInt32BE(16);
  const h = pic.readUInt32BE(20);
  if (w > 1024 || h > 1024) problems.push(`entry.png is ${w}x${h} pixels (max 1024x1024)`);
} else {
  problems.push('entry.png does not start with PNG bytes');
}
for (const p of problems) console.error(`gate limit: ${p}`);
