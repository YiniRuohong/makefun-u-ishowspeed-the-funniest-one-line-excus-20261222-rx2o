import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";

import { SENTENCE } from "./sentence.ts";

export function validateEntry(text: string): string {
  if (text !== text.trimEnd() || text.length < 1 || text.length > 199) {
    throw new Error(`entry must be 1-199 characters with no trailing whitespace, got ${text.length}`);
  }
  return text;
}

export function main(): void {
  const outPath = resolve(process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt");
  const entry = validateEntry(SENTENCE);
  mkdirSync(dirname(outPath), { recursive: true });
  writeFileSync(outPath, entry + "\n", "utf8");
  console.log(`entry length: ${entry.length}`);
}

const invokedDirectly = /(^|\/)main\.ts$/.test(process.argv[1] ?? "");
if (invokedDirectly) main();
