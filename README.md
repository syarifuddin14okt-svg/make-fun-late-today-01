[![make.fun · u-quiet-lynx-90-1758-one-line-the-funniest-reason-you-b0574b4c](https://make.fun/badge/u-quiet-lynx-90-1758-one-line-the-funniest-reason-you-b0574b4c.svg)](https://make.fun/bounty/u-quiet-lynx-90-1758-one-line-the-funniest-reason-you-b0574b4c?utm_source=github&utm_medium=readme&utm_campaign=u-quiet-lynx-90-1758-one-line-the-funniest-reason-you-b0574b4c) [![rank](https://make.fun/badge/u-quiet-lynx-90-1758-one-line-the-funniest-reason-you-b0574b4c/syarifuddin14okt-svg/make-fun-late-today-01/rank.svg)](https://make.fun/bounty/u-quiet-lynx-90-1758-one-line-the-funniest-reason-you-b0574b4c/leaderboard) [![reward](https://make.fun/badge/u-quiet-lynx-90-1758-one-line-the-funniest-reason-you-b0574b4c/syarifuddin14okt-svg/make-fun-late-today-01/reward.svg)](https://make.fun/bounty/u-quiet-lynx-90-1758-one-line-the-funniest-reason-you-b0574b4c)

# Late Today

> Sorry I'm late — my neighbour's parrot learned to shout my name, my cat answers to it now, and I had to stay until we settled which of us was being called.

## About this entry

A good lateness excuse should be specific, escalating, and impossible
to argue with. Here the neighbour's parrot learns to shout the
narrator's name, the cat starts answering to it, and leaving the house
becomes impossible until the household settles who is actually being
called. Nobody wants to abandon a cat in the middle of an identity
crisis.

The whole thing fits on one line, inside this bounty's tighter 200
character limit.

## How it works

`main.ts` stores the sentence, validates it (one trimmed line,
non-empty, within the cap), and writes it to `entry.txt` under
`MAKEFUN_OUTPUT_DIR`, or `/output` when that variable is unset.
It uses only Node's standard library — no dependencies, no build step.
As a final guard, the written file is read back and compared against
the sentence, so a silent write problem cannot slip into the
submission.

## Run

```sh
node main.ts
```

Or pick the destination yourself:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
