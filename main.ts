// The Excuse You Blurt Out After Wiping Production — one line only, the
// excuse a developer blurts out the instant the production database is
// gone. Gate: /output/entry.txt, UTF-8 text, 1 to 140 characters.
// Local check: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const CAP = 140;

const line =
  "Good news: we have a backup. Bad news: it lived on the same server as production — right next to the database I just dropped.";

if (line.length < 1 || line.length > CAP) {
  console.error(`line is ${line.length} characters, outside the 1-${CAP} cap`);
  process.exit(1);
}
if (line.includes("\n")) {
  console.error("line must be a single line");
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
console.log(`wrote ${join(outDir, "entry.txt")} (${line.length} characters)`);
