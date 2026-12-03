// Entry for "One-Star Earth: An Alien's Verdict": the alien tourist
// files a one-star review of Earth over the hotel shower.
// Writes the review to /output/entry.txt for the judge.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const line =
  'The shower has two taps, one marked H and one marked C, and after an hour of careful alien science I can confirm both mean scalding. ' +
  'One star; I have been boiled on friendlier worlds.';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), line, 'utf8');
