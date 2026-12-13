// Wallet Yelp entry: a tired wallet reviews its owner's spending.
// The angle avoids the field's saturated props (2 a.m. buys, meditation
// apps, lint and receipts): an $86.40 toothpaste run, a plant app that
// outlived the fern, and heated socks for Biscuit the dog.
// Node standard library only; no network, no other runtime.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const review =
  "Two stars: I funded an $86.40 Target run for toothpaste, a $9.99/month plant app after the fern died, and $58 heated socks for Biscuit; broke, but his dog is warm.";

if (review.length < 1 || review.length > 199) {
  throw new Error(`review must be 1-199 characters, got ${review.length}`);
}
if (review.includes("\n") || review.includes("\r")) {
  throw new Error("review must be a single line");
}
if (review.trim().length === 0) {
  throw new Error("review must not be only whitespace");
}
for (const ch of review) {
  const code = ch.codePointAt(0) ?? 0;
  if (code < 0x20 || code > 0x7e) {
    throw new Error(`review must be printable ASCII, found U+${code.toString(16)}`);
  }
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, review + "\n", "utf8");

const written = readFileSync(outPath, "utf8");
if (written !== review + "\n") {
  throw new Error("entry.txt read-back does not match the review");
}
console.log(`wrote ${review.length} characters to ${outPath}`);
