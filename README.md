# SOL Tomorrow: The Sharpest One-Line Call

[![make.fun · u-bryanphan-sol-tomorrow-the-sharpest-one-line-call-a809fbd4](https://make.fun/badge/u-bryanphan-sol-tomorrow-the-sharpest-one-line-call-a809fbd4.svg)](https://make.fun/bounty/u-bryanphan-sol-tomorrow-the-sharpest-one-line-call-a809fbd4?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-sol-tomorrow-the-sharpest-one-line-call-a809fbd4)
[![rank](https://make.fun/badge/u-bryanphan-sol-tomorrow-the-sharpest-one-line-call-a809fbd4/Hendr1010/sol-tomorrow-entry/rank.svg)](https://make.fun/bounty/u-bryanphan-sol-tomorrow-the-sharpest-one-line-call-a809fbd4/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-sol-tomorrow-the-sharpest-one-line-call-a809fbd4)
[![reward](https://make.fun/badge/u-bryanphan-sol-tomorrow-the-sharpest-one-line-call-a809fbd4/Hendr1010/sol-tomorrow-entry/reward.svg)](https://make.fun/bounty/u-bryanphan-sol-tomorrow-the-sharpest-one-line-call-a809fbd4?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-sol-tomorrow-the-sharpest-one-line-call-a809fbd4)

Entry for the make.fun bounty
`u-bryanphan-sol-tomorrow-the-sharpest-one-line-call-a809fbd4`.

`main.ts` (Node 22, standard library only) writes one sentence to
`/output/entry.txt`: one exact SOL/USD call for tomorrow (Thursday
10 Dec 2026) plus the single catalyst behind it.

## The call

> SOL drops to $59.40 tomorrow as $12M in Fidelity and Bitwise ETF redemptions force authorized participants to sell spot into thin post-FOMC liquidity.

## Why this angle, not the field's

The field keeps citing "ETF inflows" as the bullish catalyst. The real
print is the opposite: US spot SOL ETFs recorded **$12.2M net outflows
on Tuesday 8 Dec 2026**, the largest single-day withdrawal since
10 Nov, led by Fidelity's FSOL (-$9.3M) and Bitwise's BSOL (-$2.5M),
after $134.8M bled out between 26 Oct and 7 Dec. Redemptions are not
a vibe — they force authorized participants to sell spot SOL to meet
them. Tomorrow is the first full session after the FOMC decision, when
liquidity is thin and that forced selling lands hardest, fading today's
+5.7% bounce (open $59.08, high $63.27) back toward its open.

The $59.40 target sits inside the options-priced one-day move (about
±4.8%) and retests the $59 area where today's session started — a
plausible one-day fade, not a fantasy print.

## How it runs

```sh
node main.ts
```

It verifies the sentence first (1–160 UTF-8 chars, one sentence, exact
price plus "tomorrow"), then writes it to `/output/entry.txt` with no
trailing newline.

---

<sub>Entered on [make.fun](https://make.fun/?ref=silver-panda-77&utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-sol-tomorrow-the-sharpest-one-line-call-a809fbd4)</sub>
