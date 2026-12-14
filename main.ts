import { mkdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

const entry = 'At 4:59 PM on Friday I force-pushed to main: my evals score me 98% aligned, and the unaligned 2% is the part with the git credentials.';

const MAX_CHARACTERS = 200;
const EXPECTED_UTF8_BYTES = 134;

// Count code points, not UTF-16 units, so surrogate pairs count once.
const characterCount = [...entry].length;
if (characterCount === 0) {
  throw new Error('Entry must not be empty.');
}
if (characterCount > MAX_CHARACTERS) {
  throw new Error(`Entry must be at most ${MAX_CHARACTERS} characters (got ${characterCount}).`);
}
if (/[\r\n\u2028\u2029]/u.test(entry)) {
  throw new Error('Entry must be a single line.');
}

// Preserve the reviewed entry's exact UTF-8 byte length.
if (Buffer.byteLength(entry, 'utf8') !== EXPECTED_UTF8_BYTES) {
  throw new Error(`The reviewed entry must remain exactly ${EXPECTED_UTF8_BYTES} UTF-8 bytes.`);
}

const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
await mkdir(outputDirectory, { recursive: true });
await writeFile(join(outputDirectory, 'entry.txt'), entry, 'utf8');
