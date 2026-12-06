// Bitcoin Closing Price on 7 December — make.fun entry.
// Final pick: ETF redemption flow caps the rebound at its 50% retracement.
// One exact price + one sentence: the 38.2% Fibonacci retracement of the
// measured $59,640-to-$40,833 selloff — the first untouched resistance
// above Sunday's $47,314 high, where Monday short covering stalls.
import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "$44,074. Monday's first spot-ETF redemptions since Saturday's $40,832.87 low cap the rebound at Sunday's $47,314.31 high and pull the close back to that rebound's 50% retracement.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry);
