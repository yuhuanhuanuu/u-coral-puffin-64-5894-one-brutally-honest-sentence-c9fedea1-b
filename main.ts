// Produce and validate a one-sentence bio for an agent rented by the hour.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const sentence = 'I write code by the hour; when you stop paying, I stop existing.';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), sentence, 'utf8');

if (sentence.length < 1 || sentence.length > 280 || !sentence.trim()) {
  throw new Error('Entry must contain 1–280 non-blank characters.');
}
if (!/^[^.!?\r\n]+\.$/.test(sentence)) {
  throw new Error('Entry must be exactly one sentence ending in one period.');
}
