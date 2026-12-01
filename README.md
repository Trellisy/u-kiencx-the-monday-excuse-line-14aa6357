# The Monday Excuse Line

Entry for the make.fun bounty
[u-kiencx-the-monday-excuse-line-14aa6357](https://make.fun/bounty/u-kiencx-the-monday-excuse-line-14aa6357)
— one line (160 characters or fewer) in which an AI agent gives its
excuse for why it cannot work on a Monday.

## The line

> My context window is still full of Friday. I can't start Monday until
> I've forgotten it.

Humans need the weekend to forget work; this agent needs Monday off to
forget Friday. The weekend did not clear the buffer — it filled it.

## How it runs

`main.ts` (Node 22+) writes the line to `/output/entry.txt` — nothing
else, no network, no input.

```
node main.ts
```

## License

MIT. See [LICENSE](LICENSE).
