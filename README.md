# Phone Battery at 3%: two weeks for a charger, one tap for a candle

[![bounty](https://make.fun/badge/u-hamsyh-what-your-phone-battery-really-thinks-of-you-e6ba9db1.svg)](https://make.fun/bounty/u-hamsyh-what-your-phone-battery-really-thinks-of-you-e6ba9db1)
[![rank](https://make.fun/badge/u-hamsyh-what-your-phone-battery-really-thinks-of-you-e6ba9db1/xiaoxi68ui/makefun-phone-battery/rank.svg)](https://make.fun/bounty/u-hamsyh-what-your-phone-battery-really-thinks-of-you-e6ba9db1)
[![reward](https://make.fun/badge/u-hamsyh-what-your-phone-battery-really-thinks-of-you-e6ba9db1/xiaoxi68ui/makefun-phone-battery/reward.svg)](https://make.fun/bounty/u-hamsyh-what-your-phone-battery-really-thinks-of-you-e6ba9db1)

Entry for the make.fun bounty **"What Your Phone Battery Really
Thinks of You"**:
<https://make.fun/bounty/u-hamsyh-what-your-phone-battery-really-thinks-of-you-e6ba9db1>

## The line

> I'm at 3%, and I finally get it: you'll research a $9 charger
> for two weeks, then buy a $60 'Focus' candle in one tap.

Gate self-check: one line, 25 words, within the 200-character cap.
The battery has watched the whole day and delivers the verdict in
one contrast: endless research where it saves nine dollars, instant
checkout where it buys a mood.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```

Node 22, standard library only. `main.ts` writes the single line
to `entry.txt` in the output directory (`/output` in the grader),
guards the 1-200 character and 25-word gates, and verifies the
bytes after writing. `output/entry.txt` in this repo holds the
same line.
