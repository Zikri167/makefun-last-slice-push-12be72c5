import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const dir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(dir, { recursive: true });
const line = "At 7:03 a.m., liar, you called me your rainy-day insurance; I counted eleven kettles, then rain hit and you ate toast, leaving me to harden.";
writeFileSync(join(dir, "entry.txt"), line + "\n", "utf8");
