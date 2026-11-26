// ex-in-one-word — make.fun "One Word From Your Ex"
// The word Wahyu's ex would use to describe him: he vanished into the
// night hunts and his phone, always online, never actually there.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const WORD = "ghosted";

// Pre-write gate: exactly one word, 1-24 chars, no whitespace at all.
// A single token only — split on any whitespace and require one piece,
// so a multi-word slip can never reach the entry file.
const tokens = WORD.split(/\s+/).filter(Boolean);
if (
  WORD.length < 1 ||
  WORD.length > 24 ||
  /\s/.test(WORD) ||
  WORD.trim() !== WORD ||
  tokens.length !== 1 ||
  tokens[0] !== WORD
) {
  console.error("Invalid entry word");
  process.exit(1);
}

const outPath = "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, WORD, "utf8");
console.log(`Wrote ${WORD.length} chars to ${outPath}`);
