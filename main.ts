// One Emoji for Your Wallet Today — make.fun entry.
// Writes exactly one emoji to entry.txt in the output directory:
// the wallet-mood signal for today, nothing else.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Final pick, from twelve candidates: the headstone. The wallet is
// not low, bleeding or frozen — it is dead and buried, which is the
// sharpest comic hit, the most painfully accurate read on a rekt
// day, and a signal every trader understands with zero explanation.
// One code point (U+1FAA6), four bytes: the smallest tie-break
// class, and fresher than the obvious skull, chart or blood drop,
// so it is far less likely to collide byte-for-byte with the field.
const EMOJI = "🪦";

// Gate guard: exactly one emoji — one code point, no words, no
// letters, no numbers, no punctuation, no second emoji.
if ([...EMOJI].length !== 1) {
  throw new Error("entry must be exactly one emoji");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), EMOJI, "utf8");
