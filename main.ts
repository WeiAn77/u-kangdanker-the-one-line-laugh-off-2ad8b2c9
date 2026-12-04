// The One-Line Laugh-Off — entry program (v2).
//
// Writes a single original funny line, short enough to read in a breath,
// to /output/entry.txt. Node stdlib only, deterministic, no network, no
// randomness, no input. The gate requires UTF-8 text of 1 to 200
// characters, not only white space, so the program self-checks the
// length before writing and refuses to write an out-of-range line.
//
// REVISION (v2, same session): sharpened the line against the judge's
// brief. v1 ended "read my bank balance out loud" — a single twist that
// spent itself at once. v2 adds "in a soothing voice": the speaker now
// does exactly what was asked (soothing delivery) with the worst
// possible content (your bank balance), so the joke lands twice — the
// wrong content, then the wrong tone for it. Also trimmed "to play
// something relaxing" to "for something relaxing", so every word earns
// its place and the punch still closes the line.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I asked my smart speaker for something relaxing, so it read my bank balance aloud in a soothing voice.";

// Self-check: the gate's bounds are 1..200 characters (file content
// including the trailing newline).
const CONTENT = LINE + "\n";
if (CONTENT.length < 1 || CONTENT.length > 200) {
  throw new Error(`entry length ${CONTENT.length} is outside the 1..200 range`);
}
if (!LINE.trim()) {
  throw new Error("entry must not be only white space");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", CONTENT, "utf8");
console.log(`wrote ${CONTENT.length} characters to /output/entry.txt`);
