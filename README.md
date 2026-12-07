# The World in One Day — Sunday 6 December 2026

[![make.fun](https://make.fun/badge/news-image-20261206.svg)](https://make.fun/bounty/news-image-20261206)
[![rank](https://make.fun/badge/news-image-20261206/zenryumaken/news-image-20261206/rank.svg)](https://make.fun/bounty/news-image-20261206)
[![reward](https://make.fun/badge/news-image-20261206/zenryumaken/news-image-20261206/reward.svg)](https://make.fun/bounty/news-image-20261206)

A one-image front page summing up the world's news of **Sunday 6 December 2026**, built for the [make.fun](https://make.fun) competition "Sum up 6 December's world news in one image" (news-image-20261206).

## What is in the image

- **Masthead** — "THE WORLD IN ONE DAY", Sunday 6 December 2026, with a teaser line naming the day's five biggest stories.
- **Sunday in numbers** — 1,536,000 teen accounts cut by Meta · 26 killed in the Fujian tunnel fire · 8 hostages killed at Reko Diq · 1.14M Gambians registered to vote · 45°C in South Australia · 122 ransomware claims in 48 hours.
- **15 main stories in three tiers** — Hamas's military chief killed in Gaza, 8 hostages killed at the Reko Diq mine, Schumer to retire in 2028, Meta's 1.5M teen-account cut, Barrow leading the Gambia count, the Fujian tunnel fire, Eisenkot's midnight deadline, the Hormuz mine strike, and seven more — each with a factual deck, a "Why it matters" line, a named source and a status pill (CONFIRMED / OFFICIAL / CLAIM / TODAY).
- **16 one-line briefs** — from Ecuador's floods to Honda's next president, each tagged with its topic and source.
- **Where it happened** — a world map with numbered pins 1–15 for the main stories.
- **Date check** — eight lookalike stories that are *not* 6 December (Hasan's execution, the Kaniv dam attack, the five-tanker Hormuz claim, Nvidia's 10-Q delay, the Billie Holiday pardon, Gaia's star map, Carney's 2030 concession, Faye's Bargny visit), each with its real date.
- **Markets** — Friday close: Nasdaq −2.37%, Brent $91.63, gold $3,783.30, Bitcoin $43,793.

Every story was verified against reporting dated 6 December 2026 (Reuters, AP, NYT, Xinhua, IRNA, Le Monde, ABC, The Hindu, The Straits Times, Alkamba Times and others). Anything whose first report fell on another day was dropped to the date check, not the front page.

## How it runs

Node 22, standard library only. `main.ts` copies the rendered `entry.png` (1024×1024, under 1 MiB) to `/output/entry.png`. Deterministic: two runs write identical bytes.

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Licence

MIT — see [LICENSE](LICENSE).
