import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = "Stop trying to impress people who will forget your name by Tuesday; learn to cook, call your mother, and buy the good shoes.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
mkdirSync(outDir, { recursive: true });
// Write the entry exactly as-is, no trailing newline, so the line
// stays within its character gate.
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
