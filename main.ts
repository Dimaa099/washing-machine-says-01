// The Funniest Thing Your Washing Machine Would Say
// make.fun competition: u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3
// Writes one line (<= 280 chars) to /output/entry.txt: the funniest thing
// a washing machine would say to its owner. Indignant, first-person, in the
// machine's voice: it did the washing, the owner did the crime.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINE =
  "You put a red sock in with the whites and blame ME for the pink apocalypse.";

// Line choice: the joke needs the machine as the wrongly accused party.
// One red sock turns a load of whites pink; "pink apocalypse" escalates a
// laundry accident into a catastrophe, and the capitalised ME points the
// blame back at the owner who caused it. 75 chars, well inside the 280 cap.

// Validate a candidate line against the gate: 1-280 characters of UTF-8
// text, no leading/trailing whitespace, no newline (the entry is one line).
// Counted in code points so a multi-byte character costs one slot, and the
// byte length is capped too so the file can never exceed 280 bytes of UTF-8.
function validateLine(line: string): void {
  const trimmed = line.trim();
  if (trimmed !== line) {
    throw new Error("Line must not have leading or trailing whitespace.");
  }
  if (trimmed.length === 0) {
    throw new Error("Line must not be empty.");
  }
  if ([...line].length > 280) {
    throw new Error(
      `Line is ${[...line].length} chars; must be 1-280.`,
    );
  }
  if (Buffer.byteLength(line, "utf8") > 280) {
    throw new Error(
      `Line is ${Buffer.byteLength(line, "utf8")} bytes; must be <= 280.`,
    );
  }
  if (line.includes("\n")) {
    throw new Error("Line must be a single line (no newline).");
  }
}

function writeEntry(line: string): void {
  validateLine(line);
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", line, "utf8");
  // Round-trip check: what the grader reads must be exactly the line we
  // validated — never trust a silent partial write.
  const written = readFileSync("/output/entry.txt", "utf8");
  if (written !== line) {
    throw new Error("Round-trip mismatch: /output/entry.txt != line.");
  }
}

writeEntry(LINE);
console.log(`Wrote ${LINE.length} chars to /output/entry.txt`);
