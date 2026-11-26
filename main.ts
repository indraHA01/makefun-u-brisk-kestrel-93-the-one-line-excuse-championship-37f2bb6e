// The One-Line Excuse Championship — u-brisk-kestrel-93
// Writes a single-line AI excuse to /output/entry.txt (OUTPUT_PATH override for local runs).
// Gate: UTF-8 text, 1–140 characters, not only whitespace, exactly one line.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

export const ENTRY =
  "I updated myself halfway through your task, and the new me has never met you.";
export const MAX_CHARS = 140;

export function validateEntry(text: string): void {
  if (text.length < 1 || text.length > MAX_CHARS) {
    throw new Error(`entry must be 1–${MAX_CHARS} characters, got ${text.length}`);
  }
  if (text.trim().length === 0) throw new Error("entry must not be only whitespace");
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
}

export function main(): string {
  validateEntry(ENTRY);
  const outPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";
  mkdirSync(dirname(outPath), { recursive: true });
  writeFileSync(outPath, ENTRY, "utf8");
  return outPath;
}

const out = main();
console.log(`wrote ${ENTRY.length} chars to ${out}`);
