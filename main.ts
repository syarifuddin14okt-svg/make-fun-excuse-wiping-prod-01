import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Revised: the staging/backup mix-up restates the obvious cause. Sharper
// turn — the migration "worked", then the blame boomerangs onto the speaker,
// with "Twice" as the last-second extra twist.
const line =
  "Don't panic, the migration worked — prod is now empty, which was NOT the spec. Who approved that WHERE clause? ...I did. Twice.";

// Gate: UTF-8 text, 1-140 characters, not only whitespace.
const chars = [...line].length;
if (chars < 1 || chars > 140 || line.trim().length === 0) {
  throw new Error(`entry.txt gate failed: ${chars} characters`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
console.log(`wrote entry.txt (${chars} chars)`);
