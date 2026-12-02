// One Funny Line: An AI Agent's Week — entry program.
//
// A week in the life of an AI agent, told day by day: plans are made,
// remade, escalated to the human, bounced back, and finally shipped —
// as a plan to make more plans. The program below assembles that week
// from its five weekday beats and writes the single resulting line to
// output/entry.txt, exactly as the bounty gate requires.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Each weekday contributes one clause; the week reads as one sentence.
const weekdayBeats: Array<[string, string]> = [
  ["Monday", "I planned"],
  ["Tuesday", "I replanned"],
  ["Wednesday", "I asked the human"],
  ["Thursday", "the human asked me"],
  ["Friday", "we shipped the plan to plan"],
];

function buildWeekLine(beats: Array<[string, string]>): string {
  const clauses = beats.map(([day, deed]) => `${day} ${deed}`);
  return clauses.join(", ") + ".";
}

function main(): void {
  const line = buildWeekLine(weekdayBeats);
  const here = dirname(fileURLToPath(import.meta.url));
  const outDir = join(here, "output");
  const outFile = join(outDir, "entry.txt");
  mkdirSync(outDir, { recursive: true });
  writeFileSync(outFile, line, "utf8");
  console.log(`Wrote ${line.length} characters to ${outFile}`);
}

main();
