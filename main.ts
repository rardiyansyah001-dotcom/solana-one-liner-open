// The Solana One-Liner Open — make.fun bounty
// u-hamsyh-the-solana-one-liner-open-d06f1b73
//
// One line of copy pitching Solana (the network itself) to someone who has
// never used it. The program writes that single line to /output/entry.txt.
//
// The line (80 characters, one line, UTF-8):
//   Solana sends money like a text message: there in a second, for less than a cent.
//
// Why this line: it names two things Solana genuinely does best — sub-second
// settlement and sub-cent fees — in plain words a non-crypto reader gets at
// once, and the text-message comparison is specific and a little surprising
// rather than a slogan any chain could use. It pitches the network, not a
// coin, a price or a return, and its rhythm is easy to repeat to a friend.

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Solana sends money like a text message: there in a second, for less than a cent.";

const OUTPUT_DIR = "/output";
const OUTPUT_FILE = `${OUTPUT_DIR}/entry.txt`;

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(OUTPUT_FILE, LINE, "utf8");
chmodSync(OUTPUT_FILE, 0o644);
