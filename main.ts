const { mkdirSync, writeFileSync } = require('node:fs');
const { join } = require('node:path');

const joke = 'I sent the robot vacuum to get a sock I was too lazy to pick up. It choked. Now I walk around both.';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const outputPath = join(outputDir, 'entry.txt');

try {
  const length = [...joke].length;
  if (length < 1 || length > 200 || !joke.trim() || /[\r\n\u2028\u2029]/u.test(joke)) {
    throw new Error('The joke must be one nonblank line of 1–200 code points.');
  }
  mkdirSync(outputDir, { recursive: true });
  // Omit a trailing newline so the file contains exactly the literal above.
  writeFileSync(outputPath, joke, 'utf8');
} catch (error) {
  const reason = error instanceof Error ? error.message : String(error);
  console.error(`Failed to write ${outputPath}: ${reason}`);
  process.exitCode = 1;
}
