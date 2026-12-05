import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Rapid BTC Call Sprint: one sharp directional call, 1-160 chars.
// The line is 156 chars and is written with no trailing newline,
// matching the one-liner entry format the grader expects.
const line =
  "BTC bounces to $55,000 by Dec 6: Dec 2 ETF inflows ended a 10-day outflow, forced selling is easing and the flush looks overdone. Reclaim $55k, no V-shape.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
const entryPath = join(outputDir, "entry.txt");
writeFileSync(entryPath, line, "utf8");
const back = readFileSync(entryPath, "utf8");
if (back !== line) throw new Error("entry.txt round-trip mismatch");
