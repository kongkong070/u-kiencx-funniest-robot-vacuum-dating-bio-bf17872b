// Funniest Robot Vacuum Dating Bio — make.fun entry
// Writes one line, the dating-app bio a robot vacuum cleaner would
// post about itself, to /output/entry.txt (program/v1 harness).
// Gate: UTF-8 text, 1 to 160 characters, not only whitespace.

import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const BIO =
  "I don't ghost — I just lose Wi-Fi under the couch and show up three days later like nothing happened.";

const OUTPUT_DIR = process.env.OUTPUT_DIR ?? "/output";
const MAX_CHARS = 160;

// Gate guard: the entry must be UTF-8 text of 1 to 160 characters and
// not only whitespace, or the sealed scorer marks it invalid and the
// judge never sees it. Fail loudly here instead of shipping a bad file.
function validate(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > MAX_CHARS) {
    throw new Error(`entry is ${chars} characters, must be 1-${MAX_CHARS}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  // No trailing newline is counted by the gate, but keep the file exact:
  // the text above is the whole entry, nothing else.
}

function main(): void {
  validate(BIO);

  // Clear only the children of the output directory. The grader mounts
  // Clear only the children of the output directory. The grader mounts
  // /output as a bind mount, so removing the directory itself throws
  // EBUSY — never rmSync the directory itself.
  mkdirSync(OUTPUT_DIR, { recursive: true });
  for (const child of readdirSync(OUTPUT_DIR)) {
    rmSync(join(OUTPUT_DIR, child), { recursive: true, force: true });
  }

  // Write the bio exactly: no trailing newline, so entry.txt holds the
  // bio and nothing else (101 chars, well inside the 1-160 gate).
  writeFileSync(join(OUTPUT_DIR, "entry.txt"), BIO, "utf8");
}

main();
