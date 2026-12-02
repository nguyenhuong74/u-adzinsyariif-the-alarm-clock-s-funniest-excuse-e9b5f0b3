import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The excuse, spoken by the clock itself. Kept deliberately tight: the
// whole file, trailing newline included, must fit in 100 characters.
const line =
  "I rang once; you hit snooze so hard my second hand is still in therapy.";

if (line.trim() !== line || line.trim().length === 0) {
  throw new Error("entry must be one non-empty trimmed line");
}
if (/[\r\n]/.test(line)) {
  throw new Error("entry must not contain a line break");
}

const output = `${line}\n`;

// Count Unicode code points rather than UTF-16 units, matching the
// character cap, and reject whitespace-only text before writing anything.
const characterCount = [...output].length;
if (characterCount < 1 || characterCount > 100) {
  throw new Error("entry must be 1-100 characters including the newline");
}
if (output.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), output, "utf8");
