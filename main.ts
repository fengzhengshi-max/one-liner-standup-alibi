// one-liner-standup-alibi — entry for make.fun's "Standup Alibi Sprint" bounty.
// The program writes a single-sentence excuse for missing the morning standup
// meeting to /output/entry.txt. Run with: node main.ts
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "I was on my way to standup when my smart fridge locked the kitchen door for a software update, and now it won't release me until I agree to its new terms of service.";

const MAX_CHARS = 180;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

const length = [...ENTRY].length;
if (length > MAX_CHARS) {
  throw new Error(`entry is ${length} chars, over the ${MAX_CHARS} limit`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry is empty");
}
if (ENTRY.includes("\n")) {
  throw new Error("entry must be a single line");
}

writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`wrote ${length}/${MAX_CHARS} chars to ${join(outDir, "entry.txt")}`);
