const walletMoodToday: string = "🧊";
const { mkdirSync: ensureDir, writeFileSync: writeEntry } = await import("node:fs"); const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output"; ensureDir(outDir, { recursive: true }); writeEntry(outDir + "/entry.txt", walletMoodToday);
