const entryWord: string = "susurrus";
const { mkdirSync: ensureOutputDir, writeFileSync: writeEntryFile } = await import("node:fs"); const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR ?? "/output"; ensureOutputDir(outputDirectory, { recursive: true }); writeEntryFile(outputDirectory + "/entry.txt", entryWord);
