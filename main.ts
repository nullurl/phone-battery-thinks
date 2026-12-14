// A dying battery delivers its verdict in one deadpan line.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const verdict: string =
  "Three percent left — you spent the rest filming fireworks in portrait, for an audience of nobody, ever.";

// Gate guard: the brief caps the line at 25 words and the scorer at 200
// characters, so refuse to emit anything that would drift over either.
const wordCount: number = verdict.split(/\s+/).filter(Boolean).length;
if (wordCount > 25 || verdict.length > 200 || verdict.trim().length === 0) {
  throw new Error(`entry out of gate: ${wordCount} words, ${verdict.length} chars`);
}

const destination: string = process.env.ENTRY_PATH ?? "/output/entry.txt";

mkdirSync(dirname(destination), { recursive: true });
writeFileSync(destination, verdict + "\n", "utf8");
console.log(verdict);
