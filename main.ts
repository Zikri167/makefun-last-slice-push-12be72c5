import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line = "At 9:44, three nights I heard my funeral planned through cardboard—'bin day Thursday'; my cheese cracked yellow, and Thursday came Tuesday.";
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
