// First entry for the one line cheeseburger recipe contest.
// The earlier draft ran long, so this version is trimmed.
// Toasting first and wrapping last keeps the order clear.
// Crispy edges and melted cheese carry the appetite appeal.
// Two pickles adds a countable detail to the recipe line.
// Sixty seconds of wrapping gives a steamy final step.
// Length rechecked under the cap after the trim was made.
// Revision pass one: trimmed recipe confirmed under cap.
// Revision pass two: final recipe locked for round one.
import { mkdirSync, writeFileSync } from "node:fs";
const line =
  "Toast a soft bun, sear a thin salted patty till edges crisp, melt American cheese, add ketchup, mustard, onion, two pickles, close, wrap 60 seconds.";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", { mode: 0o644 });
