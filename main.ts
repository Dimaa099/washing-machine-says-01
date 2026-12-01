// The Funniest Thing Your Washing Machine Would Say
// make.fun competition: u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3
// Writes one line (<= 280 chars) to /output/entry.txt: the funniest thing
// a washing machine would say to its owner. Indignant, first-person, in the
// machine's voice: it did the washing, the owner did the crime.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "You put a red sock in with the whites and blame ME for the pink apocalypse.";

// The gate allows 1-280 characters of UTF-8 text: refuse to write an
// over-long line rather than ship an invalid entry.
if ([...LINE].length > 280 || LINE.trim().length === 0) {
  throw new Error(`Line is ${[...LINE].length} chars; must be 1-280.`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`Wrote ${LINE.length} chars to /output/entry.txt`);
