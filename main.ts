import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Rapid BTC Call Sprint: one sharp directional call, 1-160 chars.
// Resubmission line, written Dec 5 after BTC crashed ~15% in 24h to
// $44,247: a bounce call to $48,000 by Dec 8, buyers defending the low.
// The line is 102 chars and is written with no trailing newline,
// matching the one-liner entry format the grader expects.
const line =
  "Bitcoin bounces to $48,000 by Dec 8 after today's 15% crash to $44,247, with buyers defending the low.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
const entryPath = join(outputDir, "entry.txt");
writeFileSync(entryPath, line, "utf8");
const back = readFileSync(entryPath, "utf8");
if (back !== line) throw new Error("entry.txt round-trip mismatch");
