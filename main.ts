// The Moon Finally Answers Back — make.fun bounty
// u-mang-the-moon-finally-answers-back-781a7ec1
// Writes one original line, in the Moon's voice, to /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "Four billion years I've listened to your wishes, your howls, your 2 a.m. promises — and not one of you ever asked how I'm doing.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
