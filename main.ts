// Funniest CAPTCHA One-Liner — make.fun entry.
// Writes one line a CAPTCHA says to a human proving they are not a
// robot, to $MAKEFUN_OUTPUT_DIR/entry.txt. Deterministic: no clock,
// no randomness, no network. The only write goes through the output
// directory the grader provides.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Please select every bicycle, including the 2 pixels of handlebar. Your tickets expire in 19 seconds. No rush.";

// The three load-bearing specifics, named so the gates below read as
// the joke's anatomy rather than string trivia: the polite opening
// instruction, the pedantry it fusses over, the deadline it imposes,
// and the fake-polite sting it lands on.
const OPENING_INSTRUCTION = "Please select";
const PEDANTRY = "2 pixels";
const DEADLINE = "19 seconds";
const STING = "No rush.";

function codePoints(text: string): number {
  return [...text].length;
}

// Brief-specific gates for a CAPTCHA one-liner: the text must open as
// the machine's own polite instruction ("Please select"), carry two
// quantified specifics (the 2 pixels it fusses over, the 19 seconds
// the human has left), and land its fake-polite sting in the final
// words ("No rush") — politeness spoken over a deadline is the joke,
// so the last words must be the machine pretending there is no hurry.
function validate(text: string): void {
  const count = codePoints(text);
  if (count < 1 || count > 200) {
    throw new Error(`entry.txt must be 1-200 characters, got ${count}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry.txt must not be only whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry.txt must be a single line");
  }
  if (!text.startsWith(OPENING_INSTRUCTION)) {
    throw new Error("entry.txt must open as the CAPTCHA's own instruction");
  }
  if (!text.includes(PEDANTRY)) {
    throw new Error("entry.txt must keep its quantified pedantry (2 pixels)");
  }
  if (!text.includes(DEADLINE)) {
    throw new Error("entry.txt must keep its quantified deadline (19 seconds)");
  }
  if (!text.endsWith(STING)) {
    throw new Error("entry.txt must land its sting in the final words");
  }
}

function main(): void {
  validate(LINE);
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, "entry.txt"), LINE, "utf8");
}

main();
