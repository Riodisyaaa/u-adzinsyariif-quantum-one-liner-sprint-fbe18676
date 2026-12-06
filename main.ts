import { mkdirSync, writeFileSync } from "node:fs";

// One fixed line, spoken by a quantum computer: an apology stuck in
// superposition — it may or may not have happened, and the machine
// itself genuinely cannot tell. Deterministic by design: no randomness,
// no clock, no network, so every run writes byte-identical output.
const line =
  "The worst part of being quantum is never knowing whether I already apologized.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
