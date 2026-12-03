import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Fixed a bug where Mondays arrived before the weekend had finished loading.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
