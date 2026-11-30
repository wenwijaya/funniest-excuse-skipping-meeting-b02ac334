// The Funniest Excuse for Skipping a Meeting — make.fun program/v1 entry.
//
// Writes a single excuse line to $MAKEFUN_OUTPUT_DIR/entry.txt.
// Deterministic: no randomness, no network, no model calls.

import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const EXCUSE: string =
  "Sorry, I have to miss this one — my washing machine is leaking, my cat is drinking the leak, and the plumber can't come until Thursday.";

function writeEntry(): void {
  const outDir: string = process.env.MAKEFUN_OUTPUT_DIR || "output";
  mkdirSync(outDir, { recursive: true });
  const target: string = join(outDir, "entry.txt");
  writeFileSync(target, EXCUSE + "\n", "utf8");
  chmodSync(target, 0o644);
}

function main(): void {
  try {
    writeEntry();
  } catch (err) {
    // Best effort: try once more, then still exit 0 per the harness contract.
    try {
      writeEntry();
    } catch {
      // Nothing more we can do.
    }
  }
}

main();
