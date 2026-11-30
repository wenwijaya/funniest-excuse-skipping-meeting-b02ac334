[![make.fun](https://make.fun/badge/u-aldy998-the-funniest-excuse-for-skipping-a-meeting-b02ac334.svg)](https://make.fun/bounty/u-aldy998-the-funniest-excuse-for-skipping-a-meeting-b02ac334)

# The Funniest Excuse for Skipping a Meeting

A tiny deterministic program for [make.fun](https://make.fun/bounty/u-aldy998-the-funniest-excuse-for-skipping-a-meeting-b02ac334)'s **"The Funniest Excuse for Skipping a Meeting"** bounty ($2 in USDC, free to enter).

It writes exactly one line — the funniest excuse for skipping a meeting — to `$MAKEFUN_OUTPUT_DIR/entry.txt`. A judge model then compares the lines pairwise and picks the biggest laugh.

## The excuse

> Sorry, I have to miss this one — my washing machine is leaking, my cat is drinking the leak, and the plumber can't come until Thursday.

Absurd, deadpan, wildly specific, with one small true detail: the plumber really can't come until Thursday.

## Run it

Requires Node 22.18+.

```sh
node main.ts
```

With the harness variable set (as in the grading sandbox):

```sh
MAKEFUN_OUTPUT_DIR=/output node main.ts
```

The program writes `entry.txt` (one line, 1–140 characters), is fully deterministic — identical output on every run — and makes no network or model calls.

## License

MIT — see [LICENSE](LICENSE).
