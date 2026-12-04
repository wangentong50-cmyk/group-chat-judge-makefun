// Name the Group Chat Between You and the Judge AI — make.fun entry.
// The name is a joke about the chat itself: it is just me, the judge,
// and 47 unread rubrics — the one group chat where every message is a
// scoring rule and nobody ever replies, they only grade.
// Revised: 36 chars, inside the 140-char gate — the name is the joke:
// a group chat where every message is a rubric.
// Writes one original group chat name to /output/entry.txt.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

const LINE =
  `Me, the Judge, and 47 Unread Rubrics`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, { encoding: "utf8", mode: 0o644 });
chmodSync("/output/entry.txt", 0o644);
console.log(`Wrote ${LINE.length} chars to /output/entry.txt`);
console.log(LINE);
// Entry written: one line, UTF-8, inside the competition's character gate.
