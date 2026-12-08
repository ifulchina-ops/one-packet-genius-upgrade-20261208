import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The judge compares entries by the file at /output/entry.txt.
const LINE = "One packet, one genius upgrade: ship the smallest change that makes the next packet unnecessary.";

const outputPaths = ["/output/entry.txt", "output/entry.txt"];
for (const outputPath of outputPaths) {
  try {
    mkdirSync(dirname(outputPath), { recursive: true });
    writeFileSync(outputPath, LINE + "\n");
    break;
  } catch {
    // Fall through to the relative fallback path.
  }
}
console.log(LINE);
