import { mkdirSync, writeFileSync } from "node:fs";

// One-line excuse: concrete receipts first, then the deadpan verdict.
// Leaving early and circling twice to hide eagerness is the shameful,
// specific detail; the third lap turning into 22 minutes late is the
// cost, and "exactly as eager" is the self-own that closes the joke.
const excuse: string =
  "I left early, drove past twice so I wouldn't look eager, then took a third lap and arrived 22 minutes late — exactly as eager.";

const outputDir: string = "/output";
const outputPath: string = "/output/entry.txt";

// The grader provides /output already, owned by another user, so never
// chmod, remove, or insist on creating it: try, ignore any failure, and
// simply write the file inside it.
try {
  mkdirSync(outputDir, { recursive: true });
} catch {
  // Directory already exists or is not ours to create; writing proceeds.
}

writeFileSync(outputPath, excuse + "\n", "utf8");
