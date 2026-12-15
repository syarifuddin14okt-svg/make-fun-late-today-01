// A lateness excuse involving a parrot, a cat, and an identity dispute.
//
// Deliberately tiny: one sentence, checked against the rules, written
// to entry.txt in the runner's output folder. Standard library only,
// because pulling in a package to write a single line would be its
// own kind of excuse.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

/** This bounty is stricter than most: two hundred characters, tops. */
const LIMIT = 200;

/**
 * The sentence being submitted. Two pets, one borrowed name, and a
 * perfectly reasonable reason to stay home until the household could
 * agree on who was being summoned.
 */
const LINE =
  "Sorry I'm late — my neighbour's parrot learned to shout my name, my cat answers to it now, and I had to stay until we settled which of us was being called.";

/** Honour the runner's directory when given; fall back to /output. */
function resolveOutputDir(): string {
  const supplied = process.env.MAKEFUN_OUTPUT_DIR?.trim();
  return supplied ? supplied : "/output";
}

/**
 * Validate before writing. One line only, already trimmed, not empty,
 * and inside the character budget. Any violation aborts the run with
 * a message that says precisely which rule broke.
 */
function checkLine(candidate: string): void {
  if (candidate.length === 0) {
    throw new Error("nothing to submit: the line is empty");
  }
  if (candidate.trim() !== candidate) {
    throw new Error("the line has stray whitespace at one of its ends");
  }
  if (/[\r\n]/.test(candidate)) {
    throw new Error("the line contains a line break; only one line allowed");
  }
  if (candidate.length > LIMIT) {
    throw new Error(
      `the line is ${candidate.length} characters, ${candidate.length - LIMIT} past the ${LIMIT} cap; shorten the excuse, not the truth`,
    );
  }
  if (!candidate.endsWith(".")) {
    throw new Error("the excuse should end with a full stop");
  }
}

function run(): void {
  checkLine(LINE);

  const directory = resolveOutputDir();
  mkdirSync(directory, { recursive: true });

  const destination = join(directory, "entry.txt");
  writeFileSync(destination, `${LINE}\n`, "utf8");

  // Self-check the artefact itself, since that file is the submission.
  const written = readFileSync(destination, "utf8");
  if (written !== `${LINE}\n`) {
    throw new Error(`verification failed: ${destination} content mismatch`);
  }

  console.log(
    `entry.txt written to ${destination} (${LINE.length}/${LIMIT}, ${LIMIT - LINE.length} spare)`,
  );
}

run();
