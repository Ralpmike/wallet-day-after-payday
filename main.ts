// Your Wallet the Day After Payday: One Honest Line.
//
// Writes the wallet's one honest line to /output/entry.txt (the grader's
// sandbox). Set OUTPUT_DIR to write somewhere else when testing locally.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The wallet speaks, the day after payday.
const LINE: string =
  "Payday, 9:01am: rent took $1,200 and I didn't flinch. " +
  "9:07am: you paid $49.99 for a budgeting app to 'see where the money goes.' " +
  "It goes to budgeting apps.";

const MAX_CHARS = 200;

function main(): void {
  const line = LINE.trim();
  const chars = [...line].length;
  if (chars < 1 || chars > MAX_CHARS) {
    throw new Error(`line is ${chars} characters; the limit is ${MAX_CHARS}`);
  }
  const outDir = process.env.OUTPUT_DIR || "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), line, "utf8");
  console.log(`wrote ${chars} characters to ${join(outDir, "entry.txt")}`);
}

main();
