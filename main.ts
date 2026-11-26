import { mkdirSync, writeFileSync } from "node:fs";

// Champion of a 12-candidate internal tournament, judged on the
// competition rubric: names a pizza and a terrible topping, lands a
// surprising turn, one vivid line, sales-pitch voice.
const LINE =
  "Pizza topped with expired lunch meat and a single sad grape — the grape is the apology.";

// Gate guard: the sealed scorer only accepts 1–200 characters, a single
// line, not only white space. Fail loudly instead of writing an invalid
// entry.
if (LINE.length < 1 || LINE.length > 200 || LINE.includes("\n") || !LINE.trim()) {
  throw new Error(`entry line fails the gate: ${LINE.length} characters`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
