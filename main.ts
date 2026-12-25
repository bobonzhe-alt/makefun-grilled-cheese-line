import { mkdirSync, writeFileSync } from "node:fs";

// One-line grilled cheese: cold pan, low heat, patience. The crust
// needs time to crisp before the cheese fully melts.
const line =
  "Mayo-butter the outside of two sourdough slices, pile grated aged cheddar and mozzarella inside, press in a cold pan over low heat 4 minutes a side, rest 1 minute, then pull apart.";
try {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", line + "\n", "utf8");
} catch {}
console.log(line);
