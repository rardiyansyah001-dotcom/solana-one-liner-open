// Writes the Solana one-liner to /output/entry.txt.
// Plain TypeScript, Node 22, no dependencies. The grader owns /output,
// so this only ever changes the file it creates inside it.
import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

// One line: a dollar crossing the world for less than a cent,
// arriving before its own notification can.
const line =
  "On Solana, a dollar sent across the world costs less than a cent — and lands before the notification does.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
chmodSync("/output/entry.txt", 0o644);
