import { mkdirSync, writeFileSync } from "node:fs";

// One sentence, max 25 words, proving the writer is human, not an AI.
const entry =
  "I clicked 'I'm not a robot' while eating cereal over the keyboard, and a Cheerio is now stuck under the spacebar forever.";

if (entry.trim().length < 1 || entry.length > 250) {
  throw new Error(`entry length ${entry.length} outside the 1-250 gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
