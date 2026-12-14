// What Your Phone Battery Really Thinks of You — make.fun entry.
// Node 22, standard library only. Writes one line (25 words or fewer)
// in the voice of a battery at 3% to $MAKEFUN_OUTPUT_DIR/entry.txt
// (or /output/entry.txt in the grader). The verdict: two weeks of
// research for a $9 charger, one tap for a $60 candle.

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const line =
  "I'm at 3%, and I finally get it: you'll research a $9 " +
  "charger for two weeks, then buy a $60 'Focus' candle " +
  'in one tap.';

// Gate guard, checked before writing: 1-200 characters, one line,
// not only white space, no padding a judge would have to trim —
// exactly what the sealed scorer accepts, plus the 25-word cap.
const chars = [...line].length;
const words = line.split(/\s+/).filter(Boolean).length;
if (
  chars < 1 ||
  chars > 200 ||
  words > 25 ||
  line.includes('\n') ||
  line.trim() === '' ||
  line !== line.trim()
) {
  throw new Error(
    `entry must be one line of 1-200 chars and at most 25 words, ` +
      `got ${chars} chars and ${words} words`,
  );
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
const outFile = join(outDir, 'entry.txt');
writeFileSync(outFile, line + '\n', 'utf8');

const written = readFileSync(outFile, 'utf8');
if (written !== line + '\n') {
  throw new Error('entry.txt verification failed after write');
}
