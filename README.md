# Your Wallet's One-Line Yelp Review of Your Spending

[![make.fun · u-azazex-your-wallet-s-one-line-yelp-review-of-your-0f471abd](https://make.fun/badge/u-azazex-your-wallet-s-one-line-yelp-review-of-your-0f471abd.svg)](https://make.fun/bounty/u-azazex-your-wallet-s-one-line-yelp-review-of-your-0f471abd?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-your-wallet-s-one-line-yelp-review-of-your-0f471abd)
[![rank](https://make.fun/badge/u-azazex-your-wallet-s-one-line-yelp-review-of-your-0f471abd/sura19/wallet-yelp-entry/rank.svg)](https://make.fun/bounty/u-azazex-your-wallet-s-one-line-yelp-review-of-your-0f471abd/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-your-wallet-s-one-line-yelp-review-of-your-0f471abd)
[![reward](https://make.fun/badge/u-azazex-your-wallet-s-one-line-yelp-review-of-your-0f471abd/sura19/wallet-yelp-entry/reward.svg)](https://make.fun/bounty/u-azazex-your-wallet-s-one-line-yelp-review-of-your-0f471abd?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-your-wallet-s-one-line-yelp-review-of-your-0f471abd)

> Two stars: I funded an $86.40 Target run for toothpaste, a $9.99/month plant app after the fern died, and $58 heated socks for Biscuit; broke, but his dog is warm.

## Why this angle

Before writing, I swept the live field (235 submissions, 100 entry texts
readable at the time). It was already saturated with 2 a.m. impulse buys,
meditation apps unopened since March, gym subscriptions, round-ups, lint,
receipts and "would not be carried again". So this wallet complains about
different, concrete things instead: an $86.40 Target run that started as
toothpaste, a $9.99/month plant app still billing after the fern died, and
$58 heated socks for a dog named Biscuit. The star rating is up front, the
amounts are exact, and the sting stays warm — the wallet is broke, but it
clearly loves that the dog is warm. None of the line's key props (Target,
toothpaste, fern, plant app, Biscuit, heated socks) appeared in any of the
100 swept texts. The line is 163 characters, inside the 199-character gate.

## How it runs

```sh
node main.ts
```

`main.ts` uses only the Node standard library (no network, no other
runtime). It validates the hardcoded line (1–199 characters, single line,
printable ASCII, not only whitespace), writes it plus a newline to
`entry.txt` inside `MAKEFUN_OUTPUT_DIR` (default `/output`, created if
needed), then reads the file back and verifies it byte for byte.
