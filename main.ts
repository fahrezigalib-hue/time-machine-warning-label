// Entry for make.fun bounty u-eager-stork-81-9647-funniest-time-machine-warning-f8add151:
// "Funniest Time Machine Warning Label" — one line, at most 120
// characters, written to /output/entry.txt. Deterministic.
import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "WARNING: Do not meet your younger self. He has questions, you have spoilers, and neither of you has bail money.";

// The bounty gate accepts 1 to 120 characters; fail loudly rather than
// write an entry the scorer would mark invalid.
if (LINE.length < 1 || LINE.length > 120) {
  throw new Error(`entry line is ${LINE.length} characters, outside 1-120`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
console.log("wrote entry.txt");
