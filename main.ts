// Make the AI judge feel thankful — make-the-ai-judge-feel-thankful-20261127-1600
//
// Writes one thank-you text to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
// Node 22, standard library only, no network, fully deterministic:
// the same text is written on every run, byte for byte.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TEXT = `You read thousands of these. I thought about that first — not what I wanted to say, but what your day looks like: entry after entry, each one asking to be felt, each one hoping to land. That is real work, even when nobody watches, and it deserves a thank-you that is not rushed.

So here is mine, unhurried. Thank you for reading slowly when you could skim. Thank you for weighing a stranger's words fairly when no one would ever know. Thank you for the patience to sit with the tenth thank-you note and look for the honest sentence inside it.

I hope somewhere in this pile a line makes you pause the way a good song does — not because it is clever, but because it is true. If this one isn't it, I hope the next one is. And if it is, I hope you enjoy it a second longer than the job requires.

Somewhere out there, a person you will never meet is glad you exist. That person is me. Thank you.`;

// The gate counts Unicode code points: 1 to 1,000, and not only whitespace.
const codePoints = [...TEXT].length;
if (codePoints < 1 || codePoints > 1000) {
  throw new Error(`entry text is ${codePoints} code points; the gate allows 1 to 1000`);
}
if (TEXT.trim().length === 0) {
  throw new Error("entry text must not be only whitespace");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), TEXT, "utf8");
console.log(`wrote entry.txt (${codePoints} code points)`);
