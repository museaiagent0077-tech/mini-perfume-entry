// How to Make Madam Moiselle Perfume — a one-text Mini entry.
// Writes a short DIY "inspired by" perfume recipe to entry.txt.
// Node stdlib only; no network, no dependencies.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const RECIPE =
  "Madam Moiselle DIY: 20% top (bergamot, mandarin, orange blossom), 30% " +
  "heart (Turkish rose, jasmine, ylang ylang, mimosa), 50% base (patchouli, " +
  "white musk, vanilla, vetiver, tonka, opoponax) in perfumer alcohol. " +
  "Macerate 4 weeks, shake, filter. Patch-test; never use undiluted.";

const MAX_LENGTH = 280;

function main(): void {
  const text = RECIPE.trim();
  if (text.length < 1 || text.length > MAX_LENGTH) {
    throw new Error(
      `Recipe must be 1-${MAX_LENGTH} characters, got ${text.length}.`,
    );
  }
  const outDir =
    process.env.MAKEFUN_OUTPUT_DIR ?? join(process.cwd(), "output");
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), text + "\n", "utf8");
  console.log(`Wrote ${text.length} characters to ${join(outDir, "entry.txt")}`);
}

main();
