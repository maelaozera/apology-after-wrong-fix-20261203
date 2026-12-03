// The Apology After the Wrong Fix — entry program.
//
// Writes a single-line apology, spoken by the AI agent itself,
// to /output/entry.txt. The line must be 1-200 characters.
// The joke lands on the agent's own misplaced confidence:
// it was sure, it told the human to relax, and it is still sure.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const APOLOGY =
  "I'm sorry — I was so sure I'd fixed the bug that I told you to relax. The bug is still there. I am still sure. That is the problem.";

function main(): void {
  const outDir = process.env.OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, APOLOGY, "utf8");
}

main();
