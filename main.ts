// The bus explains itself: one sentence, spoken from the driver's mirror.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const excuse =
  'I saw you waving in my mirror at 8:04, but Mrs. Alvarez had just pulled my cord and said, "Don\'t stop for anyone who waves like that," and she pays exact change.';

// The brief wants exactly one sentence inside the 1-280 character gate;
// refuse to write anything that would break either rule.
if (excuse.length < 1 || excuse.length > 280 || excuse.includes("\n")) {
  throw new Error("excuse must be one line of 1-280 characters");
}

const outDir = process.argv[2] ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), excuse, "utf8");
