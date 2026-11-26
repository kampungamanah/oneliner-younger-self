// One Line to Your Younger Self — make.fun entry
// Writes a single original line to /output/entry.txt
// (or $MAKEFUN_OUTPUT_DIR/entry.txt when that is set).
// The gate allows 1–200 characters; this line is 150.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Kid, you'll waste years rehearsing the perfect comeback for a bully who won't even remember your name — spend those years learning your own instead.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
console.log(line);
