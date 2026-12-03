// The End Is Nigh: Funniest Doomsday Prediction
// Entry program: writes one single-line doomsday prediction to entry.txt.
// The prediction names a real date and a short funny reason, with the day
// itself carrying the joke: leap day is the one day the calendar lends us,
// so the end of the world is the calendar collecting its debt.

import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));

const prediction =
  "The world ends on Tuesday, February 29th, 2028 \u2014 leap day, when the calendar finally comes to collect the extra days humanity borrowed and never paid back.";

const outDir =
  process.env.MAKEFUN_OUTPUT_DIR ||
  process.env.MAKEFUN_BOT_DIR ||
  join(here, "output");

// The gate allows 1 to 200 characters: fail loudly instead of writing an
// entry the judge would never see.
if (prediction.length < 1 || prediction.length > 200) {
  throw new Error(
    `prediction is ${prediction.length} characters, outside the 1-200 gate`,
  );
}

mkdirSync(outDir, { recursive: true });

const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, prediction + "\n", "utf8");
chmodSync(outPath, 0o644);
