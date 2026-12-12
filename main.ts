import { mkdirSync, writeFileSync } from "node:fs";

// Why the first line wins, in order of impact:
// 1. The star rating is the verdict, not decoration: 1/5 frames every
//    detail that follows as evidence in a review the noodles filed.
// 2. Three props pin it to one specific night (fifth night straight,
//    a fork rescued from the sink, a glowing keyboard at 2:13am)
//    instead of a generic "student eats badly" shrug.
// 3. The turn reclassifies the speaker: not dinner, but the alarm
//    clock for choices he keeps snoozing. The noodles stop being
//    food and become the consequence that keeps showing up.
const candidates: string[] = [
  "1/5 stars: fifth night straight, sink fork, eaten over a glowing keyboard at 2:13am - he calls me dinner, but I'm the alarm clock for choices he keeps snoozing.",
  "2/5 stars: no bowl, no egg, just a chipped mug and a man whispering 'last time' like the kettle believes him.",
  "1/5 stars: seasoning packet torn with teeth, noodles still crunchy - five stars for hunger, one for the life around it.",
  "3/5 stars: ambient light is a fridge door; chef tasted me straight from the pot and nodded like a food critic.",
];

const MAX_LENGTH = 199;

// One line, at most 199 characters. Every candidate is checked, not
// just the winner, so a future reorder can never promote a bad line.
function validateEntry(entry: string, label: string): void {
  const problems: string[] = [];
  if (entry.length < 1 || entry.length > MAX_LENGTH) {
    problems.push(`length ${entry.length} is outside 1-${MAX_LENGTH}`);
  }
  if (entry !== entry.trim()) problems.push("leading/trailing whitespace");
  if (/[\r\n\t]/.test(entry)) problems.push("contains newline or tab");
  if (/ {2,}/.test(entry)) problems.push("contains doubled spaces");
  // Iteration: hardened after the rewrite - a review line must end
  // as a finished sentence and stay plain ASCII, so smart quotes or
  // a truncated paste can never reach /output/entry.txt unnoticed.
  if (!entry.endsWith(".")) problems.push("must end with a period");
  if (/[^\x20-\x7e]/.test(entry)) problems.push("must be printable ASCII");
  if (problems.length > 0) {
    throw new Error(`${label} invalid: ${problems.join("; ")}`);
  }
}

candidates.forEach((candidate, i) => validateEntry(candidate, `Candidate ${i}`));

if (new Set(candidates).size !== candidates.length) {
  throw new Error("Candidates must be unique");
}

const entry: string = candidates[0];

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
