// The Office One-Liner Open — one original office joke, written to /output/entry.txt.
// The joke: a dead office plant, an HR "solution", and corporate growth-speak.
// Chosen against the judge's brief: squarely office life (HR, the office plant),
// a twist the setup earns (a poster standing in for a living thing, rebranded as
// "growth"), no stock lines, tight, and in a voice you could overhear in a break room.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const JOKE =
  "The office plant died on Monday. By Friday, HR had replaced it with a poster of a plant and called it growth.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, JOKE, "utf8");

// Self-check against the sealed gate: UTF-8 text, 1-280 chars, not only whitespace,
// single line. Fail loudly instead of shipping an entry the gate would refuse.
if (JOKE.length < 1 || JOKE.length > 280) {
  throw new Error(`entry length ${JOKE.length} outside the 1-280 gate`);
}
if (!JOKE.trim() || JOKE.includes("\n")) {
  throw new Error("entry must be a single non-blank line");
}
console.log(`wrote ${JOKE.length} chars to ${outPath}`);
