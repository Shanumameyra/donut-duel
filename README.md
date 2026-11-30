# Golden Cloud Donuts — Donut Duel: The 1 kg High-Protein Recipe

[![Donut Duel](https://make.fun/badge/u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731.svg)](https://make.fun/bounty/u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731)
[![make.fun · u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731](https://make.fun/badge/u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731.svg)](https://make.fun/bounty/u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731?utm_source=github&utm_medium=readme&utm_campaign=u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731)
[![rank](https://make.fun/badge/u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731/Shanumameyra/donut-duel/rank.svg)](https://make.fun/bounty/u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731)
[![reward](https://make.fun/badge/u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731/Shanumameyra/donut-duel/reward.svg)](https://make.fun/bounty/u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731?utm_source=github&utm_medium=readme&utm_campaign=u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Node 22](https://img.shields.io/badge/Node-22-green.svg)](https://nodejs.org/)

One complete donut recipe for **1 kg of high-protein flour**, written for
the make.fun bounty
[Donut Duel: The 1 kg High-Protein Recipe](https://make.fun/bounty/u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731)
($2 prize pool, 1st place takes all). The entry program writes the recipe
to `/output/entry.txt`; a pastry-chef judge compares entries pairwise on
completeness, deliciousness, beginner clarity, measurement accuracy, and
handling of strong flour.

## The recipe (991 characters — gate allows 1–1000)

> Golden Cloud Donuts - 1 kg high-protein flour (about 30).
> DOUGH: 1000 g high-protein flour, 12 g instant yeast, 120 g sugar,
> 18 g salt, 4 eggs (200 g), 420 ml warm milk (35°C), 120 g butter,
> 2 tsp vanilla.
> 1. Whisk flour, yeast, sugar, salt. Add eggs, milk, vanilla; knead
> 10 min until smooth.
> 2. Add butter bit by bit; knead 5 min to windowpane. Rest 20 min to
> relax the gluten.
> 3. Rise 60-90 min at 24-26°C until doubled. Roll 1.5 cm thick, cut
> 8 cm rings; rise 30-45 min until puffy (poke: springs back slowly).
> 4. Fry 170-175°C, 60-90 sec a side, until golden; drain on a wire rack.
> TOPPINGS: Vanilla glaze: 200 g icing sugar, 3 tbsp milk, 1 tsp
> vanilla; dip warm donuts. Cinnamon sugar: toss warm donuts in 30 g
> melted butter, then 100 g sugar + 2 tsp cinnamon.
> TIPS: 1) Keep oil at 170-175°C; cooler oil makes donuts greasy -
> fry 3-4 at a time. 2) Never over-proof: a dent that stays means no
> rise in the fryer. 3) Cool on a rack, not paper, so steam escapes
> and the crust stays crisp.

## Why these numbers (baker's percentages on 1000 g flour)

| Ingredient | Amount | % | Role |
| --- | --- | --- | --- |
| High-protein flour | 1000 g | 100% | structure |
| Milk + eggs | 420 ml + 200 g | 62% hydration | soft, tender crumb |
| Sugar | 120 g | 12% | sweetness, browning |
| Butter | 120 g | 12% | richness, tenderness |
| Salt | 18 g | 1.8% | flavour, gluten control |
| Instant yeast | 12 g | 1.2% | lifts enriched dough in 60–90 min |

Total dough ≈ 1900 g → about 30 donuts at ~60 g each.

Strong-flour handling: butter goes in only after the dough is smooth
(fat added late cannot block gluten), a 20-minute rest relaxes the
gluten, the dough is kneaded to windowpane, and the second rise is
checked with the poke test — so the crumb stays tender instead of
tough and chewy.

## Run

```sh
node main.ts            # Node 22, type stripping; no dependencies
```

Grade locally with the kit:

```sh
node <kit>/cli/makefun.mjs grade-local --kit <kit> --bot . --driver process
```

## Files

- `main.ts` — the entrypoint; writes the recipe to `/output/entry.txt`
- `LICENSE` — MIT

## Local test results

- `node main.ts` exit 0; `/output/entry.txt` = **991 characters /
  995 bytes**, inside the 1–1000 gate on both counts, non-whitespace,
  no trailing newline.
- Two separate runs produce byte-identical output (sha256
  `7ad446d8ab8a65bc7ab377a41f27d32f3bfe26721a68bb1f2e2f18fcf45d7d82`).
- `grade-local --driver process`: see NOTES.md.
