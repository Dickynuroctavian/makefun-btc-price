// make.fun entry: "Bitcoin Closing Price on 7 December"
// (u-shino-bitcoin-closing-price-on-7-december-ce99d0a2).
//
// The program writes one text (at most 240 characters) to
// /output/entry.txt: exactly one exact Bitcoin price in USD for the
// Binance BTC/USDT daily close on 7 December 2026, plus one sentence
// of concrete reasoning naming the level, catalyst and flow behind
// that number. It checks the gate limit itself before writing, so a
// local run surfaces problems before submit.
//
// Research (6 Dec 2026, ~18:10 UTC): Binance BTC/USDT traded at
// $46,570.67, up 4.48% on the day (open $44,573.44, high $47,314.31,
// low $42,540.02), rebounding 14.7% off the 5 Dec low of $40,782
// after quantum-fear selling and $1.92B of liquidations drove the
// 5 Dec close to $43,078.71. Dip-buyers are defending $46,000 and
// short-covering momentum points toward the $48,000 resistance, so
// the call sits just below it.
//
// Run locally:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
//
// Node 22, standard library only. No network, no environment secrets.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "$47,863. Bitcoin holds above the $46,000 dip-buying shelf after rebounding 14.7% off the $40,782 low set by quantum-fear liquidations, and short-covering momentum carries it toward the $48,000 resistance into Monday's close.";
const MAX_CHARS = 240;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

if (LINE.length === 0 || LINE.length > MAX_CHARS) {
  console.error(`main.ts: line is ${LINE.length} characters, limit is ${MAX_CHARS}`);
  process.exit(1);
}
if (LINE.trim() !== LINE || LINE.trim().length === 0) {
  console.error("main.ts: line must not be empty or only whitespace");
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.error(`main.ts: wrote entry.txt (${LINE.length} characters) to ${outDir}`);
