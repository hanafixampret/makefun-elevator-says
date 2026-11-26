import { writeFileSync, mkdirSync } from "node:fs";

const ENTRY =
  "Weight limit: 630 kilos. I've done the maths. One of you is taking the stairs, and it isn't me.";

// Gate from the kit: /output/entry.txt must be UTF-8 text of 1 to 120
// characters, a single line, not only white space.
if (ENTRY.length < 1 || ENTRY.length > 120) {
  throw new Error(`entry is ${ENTRY.length} chars, gate is 1-120`);
}
if (ENTRY.includes("\n") || ENTRY.trim().length === 0) {
  throw new Error("entry must be one non-blank line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY + "\n", "utf8");
console.log(`wrote ${ENTRY.length} chars`);
