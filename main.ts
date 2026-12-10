import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "You printed forty pages of memes at 2am, Maya, but your 6am boarding pass made the printer sigh, blink, and flatline.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
