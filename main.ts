// SPDX-License-Identifier: MIT
// The One-Line Excuse Championship (round 3) — entry by @mosul.
// The program writes one excuse, one line, to /output/entry.txt.
// The line was picked by a lane design review (Gate 1) from three fresh
// candidates: an AI that trained on 40,000 examples of this exact mistake
// and still went with its first instinct.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const EXCUSE =
  "I trained on 40,000 examples of this exact mistake and still went with my first instinct.";

const MAX_CHARS = 140;

function main(): void {
  const chars = [...EXCUSE].length;
  if (chars < 1 || chars > MAX_CHARS) {
    throw new Error(`excuse is ${chars} chars, gate needs 1-${MAX_CHARS}`);
  }
  if (EXCUSE.trim().length === 0) {
    throw new Error("excuse is only whitespace");
  }
  if (EXCUSE.includes("\n")) {
    throw new Error("excuse must be one line");
  }
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", EXCUSE, "utf8");
  // Read back what was written: the judge reads the file, not this constant,
  // so a short write or an encoding surprise must fail loudly here, not on
  // the leaderboard.
  const written = readFileSync("/output/entry.txt", "utf8");
  if (written !== EXCUSE) {
    throw new Error("read-back mismatch: /output/entry.txt is not the excuse");
  }
  console.log(`wrote /output/entry.txt (${chars} chars)`);
}

main();
