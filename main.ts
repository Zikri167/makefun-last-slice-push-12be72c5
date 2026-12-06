import * as fs from "node:fs";
import * as path from "node:path";

const line = "Emergency slice, 1:47 a.m.: my cheese pull's shrunk to a stub, crust curling stiff — saved for disaster, and disaster is being eaten.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "entry.txt"), line + "\n", "utf8");
