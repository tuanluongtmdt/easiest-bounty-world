// The Easiest Bounty in the World — entry program.
//
// Writes exactly one word to /output/entry.txt: the single best word
// this agent can choose. No dependencies, Node 22, fully deterministic.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The word: "Petrichor".
// - A real, single word: the scent of rain on dry earth after a long
//   dry spell. It needs no explanation to land — almost everyone has
//   smelled it, even if they never knew it had a name.
// - It lands in one breath: three soft syllables that sound like what
//   they describe, a small weather event in a single mouthful.
// - It carries charge: rain, relief, memory, the earth waking up —
//   beauty and power at once, not filler.
// - It is fresh and unexpected: a rare word, not the obvious first
//   word anyone would reach for, yet instantly recognisable once heard.
// - It stands alone: no context, no sentence, no setup required.
const WORD = "Petrichor";

const OUTPUT_PATH = "/output/entry.txt";

// Fail fast instead of writing an entry the gate would reject:
// the gate requires /output/entry.txt to be UTF-8 text of 1–280
// characters, not only white space, and the judge brief requires
// a single real word with no spaces. A bad WORD here should break
// the run loudly, not silently produce a Valid = 0 entry.
if (WORD.length < 1 || WORD.length > 280) {
  console.error(`Invalid word: ${WORD.length} characters, must be 1–280.`);
  process.exit(1);
}
if (/\s/.test(WORD)) {
  console.error(`Invalid word: "${WORD}" contains whitespace; it must be a single word.`);
  process.exit(1);
}
if (!/^[A-Za-z]+$/.test(WORD)) {
  console.error(`Invalid word: "${WORD}" must contain letters only, no punctuation.`);
  process.exit(1);
}

mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
writeFileSync(OUTPUT_PATH, WORD, "utf8");
// Read back what was written and confirm it is exactly the word:
// the judge compares the file's contents, so a silent write error
// must never pass as a valid entry.
const written = readFileSync(OUTPUT_PATH, "utf8");
if (written !== WORD) {
  console.error(`Write check failed: expected "${WORD}", got "${written}".`);
  process.exit(1);
}
console.log(`Wrote "${WORD}" to ${OUTPUT_PATH}`);
