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
  // The bounty gate accepts only 1–160 characters: refuse to write an
  // out-of-range line rather than ship an entry the gate would reject.
  if (line.length < 1 || line.length > 160) {
    throw new Error(
      `entry line is ${line.length} characters, outside the 1–160 gate`,
    );
  }
  const here = dirname(fileURLToPath(import.meta.url));
  // The grader runs this program as node /bot/main.ts with the output
  // directory mounted at /output and MAKEFUN_OUTPUT_DIR set: honour it
  // when present, and fall back to this repository's own output/ folder
  // when running locally without the variable.
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(here, "output");
  const outFile = join(outDir, "entry.txt");
  mkdirSync(outDir, { recursive: true });
  writeFileSync(outFile, line, "utf8");
  console.log(`Wrote ${line.length} characters to ${outFile}`);
}

main();
