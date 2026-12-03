// One-Line Office Joke Laugh-Off — entry program.
// Writes a single original office joke (one line, <= 200 characters)
// to /output/entry.txt, exactly as the competition's gate expects.
import { mkdirSync, writeFileSync } from "node:fs";

const JOKE =
  "I asked for a raise, and my manager gave me a new title — I'm now 'Senior Associate of Doing the Same Work,' and the pay stub agrees.";

// The gate requires 1–200 characters of non-whitespace UTF-8 text, one line.
if (JOKE.length < 1 || JOKE.length > 200 || JOKE.trim().length === 0) {
  throw new Error(`entry joke is ${JOKE.length} chars, outside the 1–200 gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", JOKE, "utf8");
