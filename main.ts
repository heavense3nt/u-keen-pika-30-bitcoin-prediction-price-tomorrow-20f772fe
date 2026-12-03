// Entry #413 — Bitcoin Prediction Price Tomorrow (u-keen-pika-30).
//
// Writes one short BTC price forecast for the close of December 6, 2026
// (the day after entries close on December 5, 2026) to /output/entry.txt.
//
// The forecast is a fixed, researched call, not a live fetch: the grader
// sandbox has no network, so the number below is baked in from research
// done at build time (December 3, 2026, ~16:00 UTC):
//   - BTC crashed ~11% on Dec 3 after US post-quantum cryptography
//     warnings (NSA/Cloudflare), from a $59,586 open to an intraday low
//     of $52,000-52,033, its lowest since August 2024; it was trading
//     near $54,600 at 15:55 UTC, with $60,000 support broken.
//   - The $52,000 level held twice intraday (Coinbase $52,033, Bitstamp
//     $52,000), which reads as panic capitulation rather than a
//     fundamental break: the trigger was a security warning, not a
//     change in Bitcoin itself.
//   - Call: an oversold bounce retraces ~55% of the $59,600 -> $52,000
//     drop ($52,000 + 0.55 * $7,600 = ~$56,200, rounded to the clean
//     $56,500 level), capped below the broken $60,000 support-turned-
//     resistance. Invalidation is a close below $52,000, opening $50,000.

import { mkdirSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

// Gate from the bounty brief: the forecast must be 1-280 characters.
const MIN_LENGTH = 1;
const MAX_LENGTH = 280;

const FORECAST =
  "Bitcoin closes December 6, 2026 at $56,500. " +
  "The Dec 3 quantum-warning panic cut BTC from $59,600 to $52,000, " +
  "its lowest since Aug 2024, but $52,000 held twice; an oversold " +
  "bounce retraces ~55% of that drop toward broken $60,000 resistance. " +
  "Wrong below $52,000, opening $50,000.";

function outputDir(): string {
  const env = process.env.MAKEFUN_OUTPUT_DIR;
  if (env && env.trim().length > 0) {
    // The harness hands us the destination; use it exactly as given.
    // Resolve it once here so the directory we create and the file we
    // write always agree, even if the harness passes a relative path.
    return resolve(env.trim());
  }
  return "/output";
}

function main(): void {
  const text = FORECAST;
  if (text.length < MIN_LENGTH || text.length > MAX_LENGTH) {
    throw new Error(
      `forecast is ${text.length} chars, gate needs ${MIN_LENGTH}-${MAX_LENGTH}`,
    );
  }
  if (text.trim().length === 0) {
    throw new Error("forecast is only whitespace");
  }
  const dir = outputDir();
  const dest = join(dir, "entry.txt");
  mkdirSync(dir, { recursive: true });
  writeFileSync(dest, text, "utf8");
}

main();
