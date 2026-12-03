// The Easiest Bounty in the World — one word, chosen well.
// kintsugi: the Japanese art of mending broken pottery with gold,
// so the cracks become the most precious part. One word holding
// beauty, strangeness, power and surprise at once — what broke is
// not hidden, it is honoured. Fresh, charged, complete on its own.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const WORD = "kintsugi";

// Gate guard: exactly one word, 1-280 characters, nothing else.
if (!/^\S+$/.test(WORD) || WORD.length > 280) {
  throw new Error("entry must be exactly one word");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), WORD, "utf8");
