# News Image — Saturday, 28 November 2026

[![make.fun](https://make.fun/badge/news-image-20261128.svg)](https://make.fun/bounty/news-image-20261128)
[![rank](https://make.fun/badge/news-image-20261128/vessalius12/news-image-28-nov/rank.svg)](https://make.fun/bounty/news-image-20261128)
[![reward](https://make.fun/badge/news-image-20261128/vessalius12/news-image-28-nov/reward.svg)](https://make.fun/bounty/news-image-20261128)

A make.fun entry for **"Sum up 28 November's world news in one image"**
(competition `news-image-20261128`).

## What it is

One image that sums up the world's news of **Saturday, 28 November 2026**,
drawn as a newspaper front page: a masthead naming the day, one lead story,
and six more stories across regions and fields — Israel, Myanmar, Gaza,
Latin America, Taiwan, Afghanistan and the U.S. economy, plus a markets
strip. Every word in the image is real text, drawn in code; every story was
verified against a named source for that day (see `SOURCES.md`).

The seven stories:

1. **Netanyahu offers Eisenkot first turn as prime minister** — in a
   long-shot unity bid after the inconclusive 27 October election, the
   prime minister says he will serve as alternate if his rival leads first.
2. **Myanmar airstrikes hit wedding and market, killing at least 30** —
   a wedding in Moe Bye (21 killed, five of them children) and a market in
   Mrauk-U (nine killed).
3. **Israeli drone strike kills two MSF staff at Gaza clinic** — two
   watchmen died at the charity's Gaza City clinic; 17 of its staff have
   now been killed in Gaza since October 2023.
4. **El Niño floods swamp Peru and Ecuador** — rivers overflowed, forcing
   rescues and evacuations; 34 have died in Ecuador since August, and a
   Peruvian helicopter crashed on a rescue mission, killing eight.
5. **Ruling DPP wins 10 of 22 races in Taiwan** — its best local-election
   result in a decade, flipping Taichung, though the KMT kept Taipei.
6. **Blast at Kunar school kills 10, wounds 110** — an explosion at a
   primary and middle school near Asadabad, blamed on negligence at a
   mining explosives depot next door.
7. **Black Friday online sales hit a record $13.1bn** — U.S. online
   spending rose 11.1% on last year, beating Adobe's forecast.

## How it is built

`render.py` draws the front page with PIL (DejaVu Serif/Sans) to
`entry.png` — exactly 1024×1024, under 1 MiB. `main.ts` (Node, standard
library only, no network) copies that image to
`$MAKEFUN_OUTPUT_DIR/entry.png` (default `/output`), so repeated runs
produce byte-identical output.

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## License

MIT — see `LICENSE`.
