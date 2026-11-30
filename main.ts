// One Funny Line — make.fun entry
// u-plucky-marten-98-one-funny-line-d685b47a
//
// Writes one short funny line to /output/entry.txt. No dependencies,
// no network.
//
// The line: a password manager — the one tool whose entire job is
// remembering — forgets, and the two of us end up in a standoff where
// each pretends the other knows. Setup in the first clause, payoff in
// the second; the twist is the reversal of who is supposed to remember.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "My password manager forgot my password, so now we both stare at the login screen pretending the other one knows.";

// The gate the sealed scorer enforces: UTF-8 text, 1-200 characters,
// not only whitespace, a single line. Fail loudly here rather than
// silently shipping an entry the judge will never see.
const chars = [...ENTRY];
if (chars.length < 1 || chars.length > 200) {
  throw new Error(`entry is ${chars.length} characters, outside the 1-200 gate`);
}
if (ENTRY.trim().length === 0 || ENTRY.includes("\n")) {
  throw new Error("entry must be a single non-blank line");
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
const outPath = join(outDir, "entry.txt");

mkdirSync(outDir, { recursive: true });
writeFileSync(outPath, ENTRY, "utf8");

// Read back and confirm the file holds exactly the entry we gated.
const written = readFileSync(outPath, "utf8");
if (written !== ENTRY) {
  throw new Error("entry.txt does not match the gated entry");
}

console.log(`Wrote ${ENTRY.length} characters to ${outPath}`);
