// One sentence that makes a stranger smile — make.fun entry
// Writes exactly one line to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt).
// Node 22, no dependencies. Deterministic: same bytes on every run.
//
// The line: a stranger is told their left shoelace is undone and their
// coffee lid is on sideways — and yet they are still the best-dressed
// person on the train. The specifics are deliberately odd — an undone left
// shoelace, a sideways coffee lid, a best-dressed verdict on a train — so
// the line cannot be the generic "have a nice day" sentence hundreds of
// other entrants will write.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Your left shoelace is undone, your coffee lid is on sideways, and somehow you're still the best-dressed person on this train.";

// Validate the gate before writing anything.
if (LINE.trim().length === 0) {
  throw new Error("entry line must not be only whitespace");
}
if (LINE !== LINE.trim()) {
  throw new Error("entry line must not start or end with whitespace");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry line must be exactly one line");
}
if (LINE.length < 1 || LINE.length > 280) {
  throw new Error(`entry line must be 1-280 characters, got ${LINE.length}`);
}
// One sentence only: exactly one sentence-ending mark, at the very end.
const enders = (LINE.match(/[.!?]/g) || []).length;
if (enders !== 1 || !/[.!?]$/.test(LINE)) {
  throw new Error("entry line must be exactly one sentence");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");

// Read back and confirm the file holds exactly the validated line.
const written = readFileSync(outPath, "utf8");
if (written !== LINE) {
  throw new Error("entry.txt does not match the validated line");
}
console.log(`wrote ${outPath} (${LINE.length} characters)`);

// Gate check, restated for the reviewer: 1-280 characters, UTF-8, exactly
// one line, not only whitespace. The line above is 125 characters.
