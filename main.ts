// Your Job in 2027: The Sharpest Line — entry program (Node 22, stdlib only).
//
// The line in one breath: by 2027 my job is translating between two AIs
// that refuse to talk to each other — a diplomat for the software that
// already replaced me.
// main.ts writes exactly that single line to /output/entry.txt.
//
// Local check (outside the grader container):
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts && cat out/entry.txt
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';

const LINE =
  'By 2027 my job is translating between two AIs that refuse to talk to each other — diplomacy for the software that already replaced me.';

// The sealed scorer takes 1-140 characters of non-whitespace on exactly
// one line. A bad line must fail here, loudly, instead of scoring zero
// in silence at the judge.
function checkLine(line: string): void {
  if (line.length < 1 || line.length > 140) {
    throw new Error(`line must be 1-140 chars, got ${line.length}`);
  }
  if (!line.trim()) {
    throw new Error('line must not be blank or whitespace-only');
  }
  if (line.includes('\n') || line.includes('\r') || line.includes('\t')) {
    throw new Error('line must be exactly one line (no newline or tab)');
  }
  if (line.startsWith(' ') || line.endsWith(' ')) {
    throw new Error('line must not start or end with a space');
  }
  if (line.includes('  ')) {
    throw new Error('line must not contain a double space');
  }
  if (!line.endsWith('.')) {
    throw new Error('line must end with a period (one complete sentence)');
  }
}

checkLine(LINE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
const dest = `${outDir}/entry.txt`;
writeFileSync(dest, LINE, 'utf8');

// Read it back and compare: a truncated or altered write must fail here,
// not arrive at the judge as a different line.
const landed = readFileSync(dest, 'utf8');
if (landed !== LINE) {
  throw new Error(
    `entry.txt came back different: wrote ${JSON.stringify(LINE)}, read ${JSON.stringify(landed)}`,
  );
}
console.log(`wrote ${dest} (${LINE.length} chars, ${LINE.split(' ').length} words)`);
