import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Describe your cat in one line: a black cat with one white sock, a 2 a.m.
// keyboard crime, and a boss who answered before I woke up.
// Gate: the line must be 1-200 characters; this one is 167.
const CHAR_LIMIT = 200;

const line =
  "Pickles, a black cat with one white sock, walked across my keyboard at 2 a.m. and typed 'jjjjjjjjjj' into my work chat — my boss replied 'noted' before I even woke up.";

const chars = [...line].length;
if (chars < 1 || chars > CHAR_LIMIT || line.trim().length === 0) {
  throw new Error(
    `entry must be 1-${CHAR_LIMIT} non-blank characters, got ${chars}`,
  );
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line, "utf8");
