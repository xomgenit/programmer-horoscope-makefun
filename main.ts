// Funniest One-Line Programmer Horoscope — make.fun entry
// Writes one horoscope line to /output/entry.txt (UTF-8, 1-159 chars).
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Scorpio: this week you will say 'no blockers' in standup while your branch has been failing CI since Tuesday.";

// Gate guard: /output/entry.txt must be UTF-8, 1-159 characters,
// a single line, and not only whitespace.
const chars = [...line].length;
if (chars < 1 || chars > 159 || line.trim().length === 0 || line.includes("\n")) {
  throw new Error(`entry outside gate: ${chars} chars`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
