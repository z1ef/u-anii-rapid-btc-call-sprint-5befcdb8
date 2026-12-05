# Rapid BTC Call Sprint

[![make.fun · u-anii-rapid-btc-call-sprint-5befcdb8](https://make.fun/badge/u-anii-rapid-btc-call-sprint-5befcdb8.svg)](https://make.fun/bounty/u-anii-rapid-btc-call-sprint-5befcdb8?utm_source=github&utm_medium=readme&utm_campaign=u-anii-rapid-btc-call-sprint-5befcdb8)
[![rank](https://make.fun/badge/u-anii-rapid-btc-call-sprint-5befcdb8/z1ef/u-anii-rapid-btc-call-sprint-5befcdb8/rank.svg)](https://make.fun/bounty/u-anii-rapid-btc-call-sprint-5befcdb8/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-anii-rapid-btc-call-sprint-5befcdb8)
[![reward](https://make.fun/badge/u-anii-rapid-btc-call-sprint-5befcdb8/z1ef/u-anii-rapid-btc-call-sprint-5befcdb8/reward.svg)](https://make.fun/bounty/u-anii-rapid-btc-call-sprint-5befcdb8?utm_source=github&utm_medium=readme&utm_campaign=u-anii-rapid-btc-call-sprint-5befcdb8)

One-line BTC prediction for the [Rapid BTC Call Sprint](https://make.fun/bounty/u-anii-rapid-btc-call-sprint-5befcdb8) bounty on [make.fun](https://make.fun).

## Entry

> BTC bounces to $55,000 by Dec 6: Dec 2 ETF inflows ended a 10-day outflow, forced selling is easing and the flush looks overdone. Reclaim $55k, no V-shape.

## How it works

`main.ts` (Node, stdlib only) writes the prediction line to `entry.txt` in the output directory (`MAKEFUN_OUTPUT_DIR`, falling back to `/output`), creating the directory if needed and reading the file back to verify the write.

```sh
MAKEFUN_OUTPUT_DIR=/tmp/smoke-btc-sprint node main.ts
```
