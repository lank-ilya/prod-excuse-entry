// prod-excuse-entry: the program behind the entry for
// "The Excuse You Blurt Out After Wiping Production".
// It writes one excuse, 1-140 characters, to entry.txt —
// the line a developer blurts out the second prod is gone.
// Local check: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
import { mkdirSync, writeFileSync } from "node:fs";

const LIMIT = 140;
const OUT_NAME = "entry.txt";

function targetDir(): string {
  return process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
}

function excuse(): string {
  return "Good news: we have a backup. Bad news: it lived on the same server as production — right next to the database I just dropped.";
}

const text = excuse();

if (text.length === 0 || text.length > LIMIT) {
  throw new Error(`excuse is ${text.length} chars; it must be 1-${LIMIT}`);
}
if (text.includes("\n")) {
  throw new Error("the excuse must stay on one line");
}

mkdirSync(targetDir(), { recursive: true });
writeFileSync(`${targetDir()}/${OUT_NAME}`, text, "utf8");
console.log(`wrote ${OUT_NAME} (${text.length} chars)`);
