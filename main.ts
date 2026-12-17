import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One text, 25 words: the dinosaur-pajama toddler was the alarm clock.
const parts = [
  "Sorry boss, woke two hours late—neighbor's toddler knocked",
  "in dinosaur pajamas, locked out, crying.",
  "I stayed till mum came home.",
  "Coming now, coffee's on me.",
];

const text = parts.join(" ");
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text + "\n", "utf8");
console.log(text);
