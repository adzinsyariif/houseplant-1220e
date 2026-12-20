import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "The new fern got my windowsill, I got the dark corner, and you tell guests I prefer low light. I never said that.";

if (line.length < 1 || line.length > 160 || line.includes("\n")) {
  throw new Error("entry line must be a single line of 1-160 characters");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
