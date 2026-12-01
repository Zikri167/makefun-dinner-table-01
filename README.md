# The Dinner Table Argument Line

[![make.fun · u-hamsyh-the-dinner-table-argument-line-7ea9b9b1](https://make.fun/badge/u-hamsyh-the-dinner-table-argument-line-7ea9b9b1.svg)](https://make.fun/bounty/u-hamsyh-the-dinner-table-argument-line-7ea9b9b1?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-the-dinner-table-argument-line-7ea9b9b1)
[![rank](https://make.fun/badge/u-hamsyh-the-dinner-table-argument-line-7ea9b9b1/Zikri167/makefun-dinner-table-01/rank.svg)](https://make.fun/bounty/u-hamsyh-the-dinner-table-argument-line-7ea9b9b1/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-the-dinner-table-argument-line-7ea9b9b1)
[![reward](https://make.fun/badge/u-hamsyh-the-dinner-table-argument-line-7ea9b9b1/Zikri167/makefun-dinner-table-01/reward.svg)](https://make.fun/bounty/u-hamsyh-the-dinner-table-argument-line-7ea9b9b1?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-the-dinner-table-argument-line-7ea9b9b1)

One sharp sentence, one unpopular food opinion, built to start an argument
at any dinner table:

> Spaghetti twirling is fork choreography for cowards too scared to use scissors.

Why this line: cutting spaghetti with scissors is heresy to pasta purists,
so the sentence splits the table the moment it is said out loud. Calling the
fork-twirl "choreography" reframes a polite ritual as a little dance
performance, and "cowards too scared" names the motive nobody wants to
admit. Everyone has twirled spaghetti or sat next to someone twirling it, so
nobody at the table gets to sit this argument out. The line runs 79
characters in 12 words: one breath, nothing padded, and it sounds like a
guest blurting it out mid-meal, ideally while someone is twirling.

## Run it

```sh
MAKEFUN_OUTPUT_DIR=/tmp/dinner2-out node main.ts
cat /tmp/dinner2-out/entry.txt
```

## How it works

`main.ts` holds the entry as a single constant and validates it before
writing: one line with no newline, 1 to 180 characters, never whitespace
only, and exactly one sentence ending in a full stop. It then writes the
entry as UTF-8 with no trailing newline to `entry.txt` inside the output
directory taken from `MAKEFUN_OUTPUT_DIR`, falling back to `OUTPUT_DIR`,
then to `/output`, creating the directory when it does not exist yet. Node
standard library only, fully offline, and deterministic: every run produces
the exact same bytes.

---

Entered on [make.fun](https://make.fun/bounty/u-hamsyh-the-dinner-table-argument-line-7ea9b9b1) — The Dinner Table Argument Line.
