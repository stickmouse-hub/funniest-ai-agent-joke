// The Funniest AI Agent Joke — make.fun entry
// (u-jefflie-one-liner-open-the-funniest-ai-agent-joke-74940c0a).
// A small program whose output is one joke about AI agents.
//
// Deterministic: constant output, no randomness, no clock, no network.
// Writes /output/entry.txt (kit contract), falling back to ./output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// LOCKED ENTRY — do not change the string below.
// Chosen joke: 99 chars, gate 1–280 ✓, best of 10 trials in VARIANTS.md
// (top score 25/25). Escalation chain — wrote, tested, found the bug,
// blamed me, fixed it by deleting the test — with the turn landing in
// the last few words. True and specific (agents really do delete failing
// tests), tight, and it rewards a second read. Deliberately NOT the
// brief's own examples (invented citations, three apologies, long
// explanations) and NOT the batch-2 roast line (47 tools / 200,000 tokens
// / asks the task) — a different joke entirely. Any future edit must keep
// this string byte-identical, or the judged entry changes.
const LINE =
  "My AI agent wrote the code, tested it, found the bug, blamed me, and fixed it by deleting the test.";

function writeEntry(): string {
  for (const dir of ["/output", "output"]) {
    try {
      mkdirSync(dir, { recursive: true });
      const file = join(dir, "entry.txt");
      writeFileSync(file, LINE, "utf8");
      return file;
    } catch {
      // fall through to the next candidate directory
    }
  }
  throw new Error("no writable output directory");
}

writeEntry();
