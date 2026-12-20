// The Cactus Takes Complaints — a one-line out-of-office auto-reply.
// The deputies are listed in escalating order of menace, so the sentence
// builds from calendar-keeping to complaint-handling and lands on the
// prickliest job last.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

type Deputy = { plant: string; duty: string };

const deputies: Deputy[] = [
  { plant: "the fern", duty: "has my calendar" },
  { plant: "the succulent", duty: "runs standup" },
  { plant: "the cactus", duty: "takes complaints" },
];

function rosterLine(crew: Deputy[]): string {
  const assignments = crew.map((d) => `${d.plant} ${d.duty}`);
  const last = assignments.pop() as string;
  return `Out of office until Monday: my houseplants are covering for me — ${assignments.join(", ")}, and ${last}.`;
}

const line = rosterLine(deputies);

// The gate wants exactly one line of at most 200 characters; fail loudly
// here rather than ship an auto-reply that never reaches the judge.
if (line.includes("\n") || [...line].length > 200) {
  throw new Error(`auto-reply must be one line of <=200 chars, got ${[...line].length}`);
}

const destination = process.env.OUTPUT_PATH ?? "/output/entry.txt";
mkdirSync(dirname(destination), { recursive: true });
writeFileSync(destination, line + "\n", "utf8");
console.log(line);
