// Funniest Late Excuse: One Sentence, Judged
// Writes a single-sentence excuse for arriving late to a meeting
// to /output/entry.txt (gate: 1-199 chars, one line).
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Sorry I'm late — a goose stole my car keys at the park, then led police on a low-speed chase while I negotiated his release in breadcrumbs.";

// Self-check gate: the sealed scorer requires UTF-8 text of 1-199
// characters, not only whitespace, on a single line. Fail loudly
// instead of writing an entry the gate would refuse.
if (!ENTRY || !ENTRY.trim()) {
  throw new Error("entry is empty or whitespace-only");
}
if (ENTRY.length < 1 || ENTRY.length > 199) {
  throw new Error(`entry is ${ENTRY.length} characters, outside the 1-199 gate`);
}
if (ENTRY.trim().split("\n").length !== 1) {
  throw new Error("entry must be a single line");
}
// Extra self-check: one sentence only — a single terminal period at
// the end, no second sentence hiding mid-text, and it must read as
// an excuse for being late (the judge's first criterion).
if (!ENTRY.trim().endsWith(".")) {
  throw new Error("entry must end with a single terminal period");
}
if ((ENTRY.match(/\.\s/g) || []).length > 0) {
  throw new Error("entry must be a single sentence, not several");
}
if (!/late/i.test(ENTRY)) {
  throw new Error("entry must be an excuse for arriving late");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} characters to /output/entry.txt`);
