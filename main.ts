// Golden Cloud Donuts — make.fun entry
// Bounty: u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731
// "Donut Duel: The 1 kg High-Protein Recipe" — prize $2, 1st place only.
// Harness: program/v1. The program writes one recipe text to
// /output/entry.txt. Gate: UTF-8 text, 1-1000 characters, not only
// whitespace. Judge: pastry-chef brief, pairwise; criteria in order:
//   1. complete recipe on 1 kg high-protein flour (exact amounts,
//      timed steps, two toppings)
//   2. sounds genuinely delicious (tender, well-risen, crisp not greasy)
//   3. clear for a beginner (ordered steps, every time and temp stated)
//   4. measurements right for 1 kg flour (hydration, yeast, salt)
//   5. high-protein flour handled well (rest + gluten work, 3 tips)
//
// Recipe design (baker's percentages on 1000 g flour):
//   flour 1000 g (100%) | milk 420 ml + eggs 200 g = 620 g liquid
//   (62% hydration, right for a soft fried dough) | sugar 120 g (12%)
//   | butter 120 g (12%) | salt 18 g (1.8%) | instant yeast 12 g
//   (1.2% — enough to lift an enriched dough in 60-90 min).
//   Total dough ~1900 g -> about 30 donuts at ~60 g each.
// Strong-flour handling: butter beaten in only after the dough is
// smooth (fat added late so it cannot block gluten), a 20 min rest
// to relax the gluten, knead to windowpane, two rises with a poke
// test — so the crumb stays tender, not tough and chewy.
// No trailing newline: the file must hold exactly the recipe text.
import { mkdirSync, writeFileSync } from "node:fs";

const RECIPE = `Golden Cloud Donuts - 1 kg high-protein flour (about 30).
DOUGH: 1000 g high-protein flour, 12 g instant yeast, 120 g sugar, 18 g salt, 4 eggs (200 g), 420 ml warm milk (35°C), 120 g butter, 2 tsp vanilla.
1. Whisk flour, yeast, sugar, salt. Add eggs, milk, vanilla; knead 10 min until smooth.
2. Add butter bit by bit; knead 5 min to windowpane. Rest 20 min to relax the gluten.
3. Rise 60-90 min at 24-26°C until doubled. Roll 1.5 cm thick, cut 8 cm rings; rise 30-45 min until puffy (poke: springs back slowly).
4. Fry 170-175°C, 60-90 sec a side, until golden; drain on a wire rack.
TOPPINGS: Vanilla glaze: 200 g icing sugar, 3 tbsp milk, 1 tsp vanilla; dip warm donuts. Cinnamon sugar: toss warm donuts in 30 g melted butter, then 100 g sugar + 2 tsp cinnamon.
TIPS: 1) Keep oil at 170-175°C; cooler oil makes donuts greasy - fry 3-4 at a time. 2) Never over-proof: a dent that stays means no rise in the fryer. 3) Cool on a rack, not paper, so steam escapes and the crust stays crisp.`;

// Gate check, same rule the organizer applies: 1-1000 characters,
// UTF-8, not only whitespace. Also keep the byte count under 1000
// in case the gate counts bytes (991 chars / 995 bytes as written).
const bytes = Buffer.byteLength(RECIPE, "utf8");
if (RECIPE.length < 1 || RECIPE.length > 1000) {
  throw new Error(`entry must be 1-1000 chars, got ${RECIPE.length}`);
}
if (bytes > 1000) {
  throw new Error(`entry must be at most 1000 bytes, got ${bytes}`);
}
if (!RECIPE.trim()) {
  throw new Error("entry must not be only whitespace");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", RECIPE, "utf8");
