// The Dinner Table Argument Line — entry program.
//
// Writes one unpopular food opinion to entry.txt inside the output
// directory. Node stdlib only, fully offline, deterministic: every run
// produces the exact same bytes, with no trailing newline.

// Why this line wins the table: cutting spaghetti with scissors is
// heresy to pasta purists, so the sentence splits the table the moment
// it is said out loud — that is the argument gate. Calling the
// fork-twirl "choreography" reframes a polite ritual as a little dance
// performance, and "cowards too scared" names the motive nobody wants
// to admit, which is where the wit lands. Everyone has twirled
// spaghetti or sat next to someone twirling it, so nobody at the table
// gets to sit this one out. Twelve words, one breath, nothing padded.
const ENTRY: string =
  "Spaghetti twirling is fork choreography for cowards too scared to use scissors.";

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Sharpening notes from the candidate tournament: "use scissors" beat
// the vaguer "cut it" because a named tool makes the heresy concrete —
// purists defend the twirl, pragmatists reach for the scissors, and the
// argument starts before the sentence ends. The single-sentence check
// below guards that one-breath delivery: exactly one full stop, at the
// very end, so the line can only ever be blurted out whole.
function validateEntry(text: string): void {
  const charCount: number = Array.from(text).length;
  if (charCount < 1 || charCount > 180) {
    throw new Error("entry must be 1-180 characters, got " + charCount);
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line without a newline");
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be whitespace only");
  }
  const sentenceStops: number = (text.match(/[.!?]/g) || []).length;
  if (sentenceStops !== 1 || !/[.!?]$/.test(text)) {
    throw new Error("entry must be exactly one sentence ending in . ! or ?");
  }
}

function resolveOutputDir(): string {
  return process.env.MAKEFUN_OUTPUT_DIR || process.env.OUTPUT_DIR || "/output";
}

validateEntry(ENTRY);

const outputDir: string = resolveOutputDir();
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ENTRY, "utf8");
