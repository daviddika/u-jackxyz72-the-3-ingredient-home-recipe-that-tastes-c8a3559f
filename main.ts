// The 3-Ingredient Home Recipe That Tastes Expensive — make.fun entry.
//
// The recipe line lives in entry.txt beside this file. This program
// reads it, checks the competition gate, and writes it unchanged to
// /output/entry.txt, or to $MAKEFUN_OUTPUT_DIR/entry.txt when that
// environment variable is set.
//
// Fixed input, no clock, no randomness and no network: repeated runs
// therefore produce byte-identical output. Node.js 22, stdlib only.
// The three ingredients are cremini mushrooms, soy sauce and cream;
// the trick is leaving the mushrooms untouched in a dry hot pan.
//
// Gate, enforced before anything is written:
//   - the trimmed text must not be blank
//   - it must be between 1 and 160 characters long
//   - it must be exactly one line, with no embedded line breaks
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const MAX_CHARS = 160;

const here = dirname(fileURLToPath(import.meta.url));
const text = readFileSync(join(here, "entry.txt"), "utf8").trim();

if (text.length === 0) {
  console.error("error: entry.txt is blank");
  process.exit(1);
}
if (text.length > MAX_CHARS) {
  console.error(`error: entry is ${text.length} characters, max ${MAX_CHARS}`);
  process.exit(1);
}
if (/[\r\n]/.test(text)) {
  console.error("error: entry must be exactly one line");
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, text, "utf8");
console.log(`wrote ${text.length} characters to ${outPath}`);
