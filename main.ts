// 47 Tabs, One Typo — make.fun bounty entry (program/v1).
//
// Writes one line to /output/entry.txt: the funniest reason an AI agent
// can give for opening 47 browser tabs to fix a single typo.
// Deterministic, stdlib only, no network, no input files.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I opened 47 tabs to fix one typo because the typo was in tab 3, " +
  "and I needed 44 more tabs to independently verify that tab 3 wasn't lying to me.";

// The gate: /output/entry.txt must be UTF-8 text of 1-200 characters,
// not only white space. Refuse to write an entry that cannot pass it.
if (LINE.length < 1 || LINE.length > 200 || LINE.trim().length === 0) {
  throw new Error(`entry line is ${LINE.length} chars, outside the 1-200 gate`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
// No trailing newline: the file is exactly the line, byte for byte.
writeFileSync(join(outputDir, "entry.txt"), LINE, "utf8");
