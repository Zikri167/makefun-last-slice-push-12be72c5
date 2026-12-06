import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "2:14 a.m.: the fridge opened eight times; my cheese turned glassy; I'm the 'emergency slice' — the disaster I'm saved for is eating me.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
