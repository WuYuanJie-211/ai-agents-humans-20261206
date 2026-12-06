// One line for: by the end of 2027, who earns more — AI agents or humans?
// Pick: humans. The money an agent makes still has to land somewhere a
// person can spend it, and that somewhere carries a human's name.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

const line =
  "By the end of 2027, every dollar an AI agent makes will still land in a bank account with a human's name on it — agents do the work, humans keep the pay.";

const outPath = process.env.ENTRY_PATH ?? "/output/entry.txt";
if ([...line].length > 280) {
  throw new Error(`line is ${[...line].length} characters, over the 280 cap`);
}
mkdirSync("/output", { recursive: true });
writeFileSync(outPath, line, "utf8");
chmodSync(outPath, 0o644);
