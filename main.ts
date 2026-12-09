import { mkdirSync, writeFileSync } from "node:fs";

// SOL Tomorrow: The Sharpest One-Line Call
// One exact SOL/USD call for tomorrow (Thu 10 Dec 2026) + one catalyst.
// Direction: DOWN. Today's +5.7% bounce to ~$62.45 runs into the fact the
// field keeps citing "ETF inflows" while the real print is the opposite:
// US spot SOL ETFs saw $12.2M net OUTFLOWS on Tue 8 Dec, the largest
// single-day withdrawal since 10 Nov, led by Fidelity FSOL (-$9.3M) and
// Bitwise BSOL (-$2.5M). Redemptions force authorized participants to sell
// spot SOL; into thin post-FOMC liquidity tomorrow that forced selling
// fades the bounce back toward today's open. Target $59.40 sits inside the
// options-priced one-day move (about +/-4.8%) and retests the $59 area.
const CALL =
  "SOL drops to $59.40 tomorrow as $12M in Fidelity and Bitwise ETF redemptions force authorized participants to sell spot into thin post-FOMC liquidity.";

function verifyCall(call: string): void {
  // Gate: 1-160 UTF-8 chars, one sentence, exact price + "tomorrow" + catalyst.
  const bytes = Buffer.byteLength(call, "utf8");
  if (bytes < 1 || bytes > 160) {
    throw new Error(`entry must be 1-160 chars, got ${bytes}`);
  }
  if (call.trim() !== call || /\n/.test(call)) {
    throw new Error("entry must be a single line with no surrounding whitespace");
  }
  if (!/\$59\.40/.test(call) || !/tomorrow/.test(call)) {
    throw new Error("entry must name the exact price and tomorrow");
  }
  // One sentence: ends with a single terminal period, and no period
  // followed by a space inside (the "$59.40" decimal point is not a
  // sentence break, so count ". " instead of every dot).
  if (!call.endsWith(".") || call.includes(". ")) {
    throw new Error("entry must be exactly one sentence");
  }
}

verifyCall(CALL);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", CALL, "utf8");
