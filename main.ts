import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const dir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), "Saved for whoever wakes first; at 5:58 a.m. it was Biscuit the dog, who circled me 3 times, sniffed my grease-cup pepperoni, chose kibble.\n");
