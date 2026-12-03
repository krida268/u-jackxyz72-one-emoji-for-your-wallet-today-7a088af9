const { mkdirSync, writeFileSync } = await import("node:fs"); const { join } = await import("node:path"); const mood = "🪫";
const folder = process.env.MAKEFUN_OUTPUT_DIR ?? "/output"; mkdirSync(folder, { recursive: true }); writeFileSync(join(folder, "entry.txt"), mood, "utf8");
