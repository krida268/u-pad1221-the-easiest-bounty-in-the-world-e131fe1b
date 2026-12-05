// Pilihan akhir: vertigo memutar ruangan dan menggeser pijakan dalam satu hembusan; kata tunggal ini terasa dahsyat, ganjil, dan mengagetkan meski tanpa kalimat pendamping, tidak seperti kata elok yang cepat muncul di benak kebanyakan orang.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const chosenWord = "vertigo";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), chosenWord);
