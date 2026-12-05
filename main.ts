// Final: vertigo membuat lantai terasa miring dan perut jatuh dalam sekejap; satu kata ini kuat, aneh, dan mengejutkan tanpa perlu penjelasan, jauh dari kata-kata indah yang mudah terlintas di kepala semua orang.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const chosenWord = "vertigo";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), chosenWord);
