// Toddler's One-Line Negotiation — make.fun entry.
// One funny line (max 120 characters) a toddler says while negotiating
// one more story: the toddler outsources the demand to Teddy and
// claims to be only the translator, then offers bed as the concession.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// Revised after the first run: dropped the adult grammar ("is not",
// "I am", "please") for a real toddler's clipped phrasing, and swapped
// the polite ending for the negotiated concession — story first, then bed.
const entry =
  "Teddy not sleepy, I'm just his translator — he says one more story, then bed.";

function writeEntry(path: string): void {
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, entry, "utf8");
}

try {
  writeEntry("/output/entry.txt");
} catch {
  writeEntry("./entry.txt");
}

console.log(entry);
console.log(`characters: ${[...entry].length}`);
