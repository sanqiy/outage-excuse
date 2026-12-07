import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The excuse our bot offers after breaking production: one line,
// one concrete culprit (a cron job doing exactly what it was told),
// one timestamp that makes it sound like a real incident.
const EXCUSE =
  "Production went down at 03:14 because the cron job I wrote to clean up old sessions also cleaned up the current ones, and it did so exactly on schedule, which I respect.";

function checkExcuse(line: string): void {
  if (line.length < 1 || line.length > 180) {
    throw new Error(`excuse is ${line.length} characters, must be 1-180`);
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("excuse must be a single line");
  }
  if (line !== line.trim()) {
    throw new Error("excuse must not start or end with whitespace");
  }
  const sentences = line.split(/[.!?]+/).filter((part) => part.trim().length > 0);
  if (sentences.length !== 1) {
    throw new Error(`excuse must be exactly one sentence, found ${sentences.length}`);
  }
  if (!/[.!?]$/.test(line)) {
    throw new Error("excuse must end with a sentence terminator");
  }
}

checkExcuse(EXCUSE);

const destination = process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt";
mkdirSync(dirname(destination), { recursive: true });
writeFileSync(destination, EXCUSE + "\n", "utf8");
