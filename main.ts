// Your Cat's One-Line Review of Your Life Choices.
// Deterministic: no network, no clock, no randomness.
// Writes one line (<=199 chars) to /output/entry.txt.
//
// Why this line: the cat's voice is a Yelp review — stars first, then the
// verdict. It judges all four things the brief asks for at once: the hours
// (14 a day), the money (the bed, the salmon), the career (the meeting),
// and the relationship (he acts shocked, as if the keyboard-sitting were
// unprovoked). The punchline lands because the cat is right: the human
// works to afford the cat's life, then resents the cat for noticing.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Two stars: he works 14 hours a day to afford a bed I sleep on, then acts shocked when I sit on his keyboard during the meeting that pays for my salmon.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
