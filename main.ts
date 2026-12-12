import { mkdirSync, writeFileSync } from "node:fs";

// Candidates considered. The winner (first) wins because: The winner folds the 1-star rating into the complaint, stacks three details from this exact night (third packet this week, unwashed mug, 2:07am, essay due at nine) and lands the turn: the noodles are not dinner but the receipt for the week's decisions. Specific shame beats a generic 2am whine.
//
// Iteration 2: v1 ended flatly on 'since Tuesday'. The rewrite spends the spare budget on the foil-licking detail, the most damning physical evidence of the night, and validation was hardened (single-line, doubled-space and uniqueness checks) at the same time.
const candidates: string[] = [
  "1/5 stars: third packet this week, boiled in the unwashed mug at 2:07am for an essay due at nine - I'm not dinner, I'm the receipt for every decision since Tuesday, and he licked the foil.",
  "2/5 stars: he calls me a 'quick snack' at 2am, then eats me over the sink in the dark like a raccoon with a deadline.",
  "1/5 stars: fourth night running, no egg, no spring onion, just him whispering 'tomorrow I'll cook properly' to a kettle.",
  "3/5 stars: ambiance is one desk lamp and a dying laptop; the chef has not slept since Thursday and it shows in the seasoning.",
];

// The gate allows one line of at most 199 characters. Length alone
// is not enough: a stray newline, leading/trailing whitespace or doubled
// spaces would slip past a length check and break the one-line format,
// so reject each explicitly. Every candidate is validated, not just the
// winner, so reordering can never promote an invalid line.
function validateEntry(entry: string, label: string): void {
  if (entry.length < 1 || entry.length > 199) {
    throw new Error(`${label} must be 1-199 characters, got ${entry.length}`);
  }
  if (entry !== entry.trim()) {
    throw new Error(`${label} must not have leading or trailing whitespace`);
  }
  if (/[\r\n\t]/.test(entry)) {
    throw new Error(`${label} must be a single line (no newline or tab)`);
  }
  if (/ {2,}/.test(entry)) {
    throw new Error(`${label} must not contain doubled spaces`);
  }
}

candidates.forEach((candidate, i) => validateEntry(candidate, `Candidate ${i}`));

if (new Set(candidates).size !== candidates.length) {
  throw new Error("Candidates must be unique");
}

const entry: string = candidates[0];

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
