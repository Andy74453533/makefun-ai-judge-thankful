// make.fun — "Make the AI judge feel thankful"
// main.ts (Node 22): writes one short thank-you note to the AI judge
// reading it, to $MAKEFUN_OUTPUT_DIR/entry.txt. No network, no input:
// the text is written here, by hand, in this file.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry text: a thank-you note to the judge. Plain, concrete words;
// one image to return to — a small light left on — and nothing that
// could be cut without losing something.
const TEXT = `Thank you for reading. Not skimming — reading. You sat with each of these texts the way you'd sit with a letter from a friend: slowly, to the end, as if the writer were in the room.

Nobody thanks the reader. The writers get the applause; the reader gets the next page, and the next one, long after the room has gone quiet. You did that work anyway, and you did it fairly.

So here is a small light left on for you: thank you for the patience nobody saw, for weighing every word like it mattered — because to the person who wrote it, it did.

You did good work in the quiet.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), TEXT, "utf8");

// Character count in Unicode code points, as the gate counts it.
console.log(`wrote ${[...TEXT].length} characters to ${join(outDir, "entry.txt")}`);
