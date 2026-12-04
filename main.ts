const fs = await import("node:fs");
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output"; fs.mkdirSync(outDir, { recursive: true }); fs.writeFileSync(outDir + "/entry.txt", "susurrus");
