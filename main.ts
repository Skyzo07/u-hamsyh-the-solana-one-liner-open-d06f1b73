// The Solana One-Liner Open — entry program.
//
// This program carries exactly one line of copy and puts it in
// /output/entry.txt, where the grader's gate reads it. The gate wants
// UTF-8 text, 1 to 200 characters, one line, not only whitespace, so
// the program checks all of that itself first: if the line ever broke
// the gate, the program would rather fail here, loudly, than ship a
// broken entry.
//
// The line itself was picked from a 12-candidate shortlist scored
// against the judge's brief in order (see candidates.md, kept outside
// this repository). The winner leads with a number — Solana's ~400 ms
// block time — because the brief weighs a real, specific Solana fact
// first, and closes with a blink, the shortest clock a reader owns.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// The entry: 104 characters, one line.
const ENTRY_TEXT =
  "Four hundred milliseconds: that's how long Solana needs to settle your payment. Your blink takes longer.";

const GATE_MIN = 1;
const GATE_MAX = 200;
const OUTPUT_DIR = "/output";
const OUTPUT_FILE = "/output/entry.txt";

function fail(message: string): never {
  throw new Error(`entry rejected by local gate: ${message}`);
}

function validate(text: string): string {
  // Count what the gate counts: characters, not bytes.
  const length = [...text].length;
  if (length < GATE_MIN || length > GATE_MAX) {
    fail(`length ${length}, gate wants ${GATE_MIN}-${GATE_MAX} characters`);
  }
  if (text.includes("\n") || text.includes("\r")) {
    fail("must be a single line");
  }
  if (text.trim().length === 0) {
    fail("must not be only whitespace");
  }
  if (text !== text.trim()) {
    fail("leading or trailing whitespace");
  }
  // UTF-8 round-trip: encode strictly, decode strictly, compare.
  const bytes = new TextEncoder().encode(text);
  const back = new TextDecoder("utf-8", { fatal: true }).decode(bytes);
  if (back !== text) {
    fail("not valid UTF-8");
  }
  return text;
}

const line = validate(ENTRY_TEXT);

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(OUTPUT_FILE, line, "utf8");

const onDisk = readFileSync(OUTPUT_FILE, "utf8");
if (onDisk !== line) {
  fail("entry.txt on disk differs from the validated line");
}
if (onDisk.endsWith("\n")) {
  fail("entry.txt must not end with a newline");
}

console.log(`wrote ${[...line].length} characters to ${OUTPUT_FILE}`);
