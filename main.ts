// Your Wallet the Day After Payday: One Honest Line.
//
// Writes the wallet's one honest line to /output/entry.txt (the grader's
// sandbox). Set OUTPUT_DIR to write somewhere else when testing locally.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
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
  if (line.trim().length === 0) {
    throw new Error("line is only white space");
  }
  const outDir = process.env.OUTPUT_DIR || "/output";
  const outFile = join(outDir, "entry.txt");
  mkdirSync(outDir, { recursive: true });
  writeFileSync(outFile, line, "utf8");
  // Read it back: the gate wants exactly this UTF-8 text, nothing more.
  const written = readFileSync(outFile, "utf8");
  if (written !== line) {
    throw new Error(`${outFile} does not hold the line as written`);
  }
  console.log(`wrote ${chars} characters to ${outFile}`);
}

main();
