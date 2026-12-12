import { mkdirSync, writeFileSync } from "node:fs";

// Candidates considered. The winner (first) wins because: The winner folds the 1-star rating into the complaint, stacks three details from this exact night (third packet this week, unwashed mug, 2:07am, essay due at nine) and lands the turn: the noodles are not dinner but the receipt for the week's decisions. Specific shame beats a generic 2am whine.
const candidates: string[] = [
  "1/5 stars: third packet this week, boiled in the unwashed mug at 2:07am for an essay due at nine - I'm not dinner, I'm the receipt for every decision since Tuesday.",
  "2/5 stars: he calls me a 'quick snack' at 2am, then eats me over the sink in the dark like a raccoon with a deadline.",
  "1/5 stars: fourth night running, no egg, no spring onion, just him whispering 'tomorrow I'll cook properly' to a kettle.",
  "3/5 stars: ambiance is one desk lamp and a dying laptop; the chef has not slept since Thursday and it shows in the seasoning.",
];

function validateEntry(entry: string, label: string): void {
  if (entry.length < 1 || entry.length > 199) {
    throw new Error(`${label} must be 1-199 characters, got ${entry.length}`);
  }
  if (entry !== entry.trim()) {
    throw new Error(`${label} must not have leading or trailing whitespace`);
  }
}

candidates.forEach((candidate, i) => validateEntry(candidate, `Candidate ${i}`));

const entry: string = candidates[0];

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
