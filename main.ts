import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Stop trying to impress people who will forget your name by Tuesday; learn to cook, call your mother, and buy the good shoes.";
const LIMIT = 200;

if (ENTRY.length > LIMIT) {
  throw new Error(`entry is ${ENTRY.length} chars, over the ${LIMIT} limit`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
mkdirSync(outDir, { recursive: true });
// Write the entry exactly as-is, no trailing newline (gate: 200 chars).
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
