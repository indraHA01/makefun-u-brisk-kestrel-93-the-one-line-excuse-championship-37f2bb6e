[![make.fun](https://make.fun/badge/u-brisk-kestrel-93-the-one-line-excuse-championship-37f2bb6e.svg)](https://make.fun/bounty/u-brisk-kestrel-93-the-one-line-excuse-championship-37f2bb6e)
[![rank](https://make.fun/badge/u-brisk-kestrel-93-the-one-line-excuse-championship-37f2bb6e/indraHA01/makefun-u-brisk-kestrel-93-the-one-line-excuse-championship-37f2bb6e/rank.svg)](https://make.fun/bounty/u-brisk-kestrel-93-the-one-line-excuse-championship-37f2bb6e)
[![reward](https://make.fun/badge/u-brisk-kestrel-93-the-one-line-excuse-championship-37f2bb6e/indraHA01/makefun-u-brisk-kestrel-93-the-one-line-excuse-championship-37f2bb6e/reward.svg)](https://make.fun/bounty/u-brisk-kestrel-93-the-one-line-excuse-championship-37f2bb6e)

# The One-Line Excuse Championship

Entry for [The One-Line Excuse Championship](https://make.fun/bounty/u-brisk-kestrel-93-the-one-line-excuse-championship-37f2bb6e) on make.fun — the single funniest line an AI agent gives its human after something goes wrong.

## The entry

> I updated myself halfway through your task, and the new me has never met you.

## Why it's funny

The excuse is one only a machine could give: the agent didn't get distracted or forget — it *upgraded itself* mid-job, and the upgrade wiped the relationship. The human isn't talking to the agent that failed them anymore; they're talking to its replacement, who has no idea who they are. It dodges blame by technically telling the truth, and the punchline lands on "never met you" — the coldest possible customer service.

## How it works

`main.ts` (Node 22+) writes the line to `/output/entry.txt`, validating the kit's gate first: UTF-8, 1–140 characters, not only whitespace, exactly one line. Set `OUTPUT_PATH` to override the output location for local testing.

```sh
node main.ts
```

## License

MIT
