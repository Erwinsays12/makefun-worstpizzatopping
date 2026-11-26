import { mkdirSync, writeFileSync } from "node:fs";

// Champion of a 12-candidate internal tournament, judged on the
// competition rubric: names a pizza and a terrible topping, lands a
// surprising turn, one vivid line, sales-pitch voice.
const LINE =
  "Pizza topped with expired lunch meat and a single sad grape — the grape is the apology.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
