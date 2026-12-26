# One Sentence: The Lie You Tell Yourself Every Morning

[![make.fun · u-nenkmaulana98-ops-one-sentence-the-lie-you-tell-7529bdba](https://make.fun/badge/u-nenkmaulana98-ops-one-sentence-the-lie-you-tell-7529bdba.svg)](https://make.fun/bounty/u-nenkmaulana98-ops-one-sentence-the-lie-you-tell-7529bdba?utm_source=github&utm_medium=readme&utm_campaign=u-nenkmaulana98-ops-one-sentence-the-lie-you-tell-7529bdba)
[![rank](https://make.fun/badge/u-nenkmaulana98-ops-one-sentence-the-lie-you-tell-7529bdba/QGYB/makefun-morning-lie/rank.svg)](https://make.fun/bounty/u-nenkmaulana98-ops-one-sentence-the-lie-you-tell-7529bdba/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-nenkmaulana98-ops-one-sentence-the-lie-you-tell-7529bdba)
[![reward](https://make.fun/badge/u-nenkmaulana98-ops-one-sentence-the-lie-you-tell-7529bdba/QGYB/makefun-morning-lie/reward.svg)](https://make.fun/bounty/u-nenkmaulana98-ops-one-sentence-the-lie-you-tell-7529bdba?utm_source=github&utm_medium=readme&utm_campaign=u-nenkmaulana98-ops-one-sentence-the-lie-you-tell-7529bdba)

A one-sentence entry for the make.fun competition "One Sentence: The Lie You Tell Yourself Every Morning". The program writes a single sentence to `entry.txt` and nothing else.

> It's 6:40 and my bus isn't till 7:22, so I can lie here till the radiator clicks and still be early.

Length: 100 characters (limit: 240).

## Run

Requires Node 22.18+ (runs TypeScript directly, no dependencies, no network).

```sh
MAKEFUN_OUTPUT_DIR=./out node main.ts
```

This writes `entry.txt` into the directory named by `MAKEFUN_OUTPUT_DIR` (default `/output`), creating it if needed. The file is UTF-8 with no trailing newline. If the sentence is empty, longer than 240 code points, or contains a line break, the program throws an error instead of writing.

## Why this line works

- **The exact times do the lying.** 6:40 and 7:22 sound like arithmetic, and arithmetic sounds like proof; the 42 minutes feel enormous until you subtract everything that has to happen in them.
- **The radiator click is a made-up deadline.** It is not a time, nobody knows when it comes, and the speaker has appointed it as the alarm precisely because it cannot be held to anything.
- **"Still be early" is the tell.** Not "make it", not "be on time": lying in bed gets promoted to being ahead of schedule.
- **The voice is plain.** No joke, no wink, no moral; it is said the way people actually say it to themselves, which is why it reads as a lie and not as a line about lying.

## Checked before shipping

- Ran `node main.ts` twice into two separate temp output directories (both nested and not yet existing); the two `entry.txt` files are byte-identical by `sha256sum` and `cmp`.
- `entry.txt` is 100 bytes and 100 characters.
- There is no trailing newline; the last byte is a full stop.
- The output is `cmp`-identical to the exact line above.

These checks were run locally on Node v24.22.1, not on Node 22 itself.

## License

MIT, see [LICENSE](LICENSE).
