// The Funniest Gym Excuse — program/v1 entry.
// Writes a single line (1–200 chars) to /output/entry.txt.
// Grader-sandbox safe: outputs go to MAKEFUN_OUTPUT_DIR (or /output),
// never a bare relative path; no repo-internal files are read.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "The gym texted me 'we miss you', so I'm playing hard to get until it apologises for the joining fee.";

// Gate guard: the sealed scorer only accepts UTF-8 text of 1–200 chars,
// not only whitespace. Refuse to write an out-of-gate line rather than
// submit an entry that can never be judged.
if ([...LINE].length < 1 || [...LINE].length > 200 || !LINE.trim()) {
  throw new Error(`entry line out of gate: ${[...LINE].length} chars`);
}
if (LINE.includes("\n")) {
  throw new Error("entry line must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
