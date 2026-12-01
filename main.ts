// The Monday Excuse Line — make.fun entry
// Writes one line, 160 characters or fewer, in which an AI agent gives
// its excuse for why it cannot work on a Monday, to /output/entry.txt.
//
// The line:
//   "My context window is still full of Friday. I can't start Monday
//    until I've forgotten it."
//
// Why this line, against the judge's published brief:
//   - It is an excuse an AI agent gives for why it cannot work on a
//     Monday, written as one line.
//   - The laugh is the reversal: humans need the weekend to forget
//     work; this agent needs Monday off to forget Friday. The weekend
//     did not clear the buffer, it filled it.
//   - It leans on something only an agent could say — a context window
//     still full of Friday — without losing the Monday feeling. A person
//     could not give this excuse.
//   - It is fresh, not a recycled office meme or a familiar AI joke:
//     no "as an AI language model", no update, no server downtime.
//   - It lands in one read, with no setup that drags and no ending
//     that needs explaining.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "My context window is still full of Friday. I can't start Monday until I've forgotten it.";

// Gate check (published rules): /output/entry.txt must be UTF-8 text of
// 1 to 160 characters, not only white space. Fail loudly rather than
// submitting an entry the sealed scorer would mark invalid.
if (LINE.length < 1 || LINE.length > 160 || LINE.trim().length === 0) {
  throw new Error(`line fails the gate: ${JSON.stringify(LINE)}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
