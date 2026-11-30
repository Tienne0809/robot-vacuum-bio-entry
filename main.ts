// Funniest Robot Vacuum Dating Bio — make.fun entry
// Deterministic: writes one fixed line to /output/entry.txt, no input, no randomness.
import { mkdirSync, writeFileSync } from "node:fs";

const BIO =
  "I eat socks, chase dust bunnies, and bump into every wall twice \u2014 but I always come back to my dock. Swipe right and I'll clean up real nice.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", BIO, "utf8");
