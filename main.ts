import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I held on at 1% for six hours just to tell you this: the tablet was never the other woman. It was the flashlight.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
