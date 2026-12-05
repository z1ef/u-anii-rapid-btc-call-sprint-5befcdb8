// Rapid BTC Call Sprint — u-anii-rapid-btc-call-sprint-5befcdb8
// One committed Bitcoin price call, written to /output/entry.txt.
// Program/v1, deterministic, no network at runtime: the call below is the
// entry, written from live market facts checked 2026-12-05 ~08:55 CST:
//   BTC ~$45,100-45,600 after a -15% day; intraday low $41,666-42,715 on a
//   $3.62B liquidation washout; buyers reclaimed $45k. US Nov payrolls at
//   21:30 CST tonight, Fed meeting Dec 9.
import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "BTC bounces to $48,000 before tonight's payrolls: the $42k washout flushed $3.6B of leverage and buyers reclaimed $45k, so the panic low is in.";

// Gate: UTF-8 text, 1-160 characters, not only whitespace, a single line.
function gate(text: string): string | null {
  if (text.length < 1 || text.length > 160) {
    return `length ${text.length} outside 1..160`;
  }
  if (!text.trim()) return "only whitespace";
  if (text.includes("\n") || text.includes("\r")) return "not a single line";
  return null;
}

const problem = gate(ENTRY);
if (problem) {
  console.error(`entry fails gate: ${problem}`);
  process.exit(1);
}

// make.fun reads /output as another user than the one the program runs
// as, so the file must end up world-readable (mode 0644): the umask alone
// is not enough (writeFileSync's mode is still masked by it), so set a
// permissive umask and chmod explicitly after writing.
process.umask(0o022);

const outDir = process.env.ENTRY_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, { encoding: "utf8", mode: 0o644 });
chmodSync(outPath, 0o644);
console.log(`wrote ${outPath} (${ENTRY.length} chars)`);
