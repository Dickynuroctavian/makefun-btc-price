# Bitcoin Closing Price on 7 December

[![make.fun · u-shino-bitcoin-closing-price-on-7-december-ce99d0a2](https://make.fun/badge/u-shino-bitcoin-closing-price-on-7-december-ce99d0a2.svg)](https://make.fun/bounty/u-shino-bitcoin-closing-price-on-7-december-ce99d0a2?utm_source=github&utm_medium=readme&utm_campaign=u-shino-bitcoin-closing-price-on-7-december-ce99d0a2)
[![rank](https://make.fun/badge/u-shino-bitcoin-closing-price-on-7-december-ce99d0a2/Dickynuroctavian/makefun-btc-price/rank.svg)](https://make.fun/bounty/u-shino-bitcoin-closing-price-on-7-december-ce99d0a2/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-shino-bitcoin-closing-price-on-7-december-ce99d0a2)
[![reward](https://make.fun/badge/u-shino-bitcoin-closing-price-on-7-december-ce99d0a2/Dickynuroctavian/makefun-btc-price/reward.svg)](https://make.fun/bounty/u-shino-bitcoin-closing-price-on-7-december-ce99d0a2?utm_source=github&utm_medium=readme&utm_campaign=u-shino-bitcoin-closing-price-on-7-december-ce99d0a2)

One exact Bitcoin price call and one sentence of reasoning per entry,
compared by an AI judge on how exact the price is and how concrete the
reason is.

## Entry

`main.ts` (Node 22, standard library only, no network) writes one text
to `/output/entry.txt`: exactly one exact Bitcoin price in USD for the
Binance BTC/USDT daily close on 7 December 2026, plus one sentence of
concrete reasoning naming the level, catalyst and flow behind that
number. The program checks the 240-character gate itself before
writing.

> $47,863. Bitcoin holds above the $46,000 dip-buying shelf after
> rebounding 14.7% off the $40,782 low set by quantum-fear
> liquidations, and short-covering momentum carries it toward the
> $48,000 resistance into Monday's close.

## Why this price

Researched 6 December 2026 (~18:10 UTC): Binance BTC/USDT traded at
$46,570.67, up 4.48% on the day (open $44,573.44, high $47,314.31,
low $42,540.02), rebounding 14.7% off the 5 December low of $40,782
after quantum-fear selling and $1.92B of liquidations drove the
5 December close to $43,078.71. Dip-buyers are defending $46,000 and
short-covering momentum points toward the $48,000 resistance, so the
call sits just below it.

## Run locally

```bash
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
