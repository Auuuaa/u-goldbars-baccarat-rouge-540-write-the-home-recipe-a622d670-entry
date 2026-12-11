// Baccarat Rouge 540: Write the Home Recipe
// Original inspired-by DIY blend built from the public notes:
// saffron + jasmine (top), amberwood + ambergris (heart),
// fir balsam, cedar, sugar cane, ambroxan, oakmoss (base).
// Writes the recipe to /output/entry.txt (gate: 1-1000 chars).
import { mkdirSync, writeFileSync } from "node:fs";

const RECIPE = `HOME BR540 — Kitchen-Counter Clone

CONCENTRATE (30 drops, 10 ml amber bottle):
Base: 6 drops cedarwood, 5 fir balsam, 3 ambroxan (10% dilution), 2 oakmoss absolute.
Heart: 4 amberwood, 3 ambergris tincture (or +2 ambroxan if you can't find it).
Top: 3 saffron tincture (5 threads soaked overnight in 1 ml perfumer's alcohol), 2 jasmine sambac absolute, 2 sugar-cane accord (or 1 drop ethyl maltol 10%).
SOURCE: absolutes and aroma chemicals from any DIY fragrance supplier; saffron threads from the spice aisle work fine.

BLEND: base first, swirl, then heart, then top. Cap and shake 30 seconds. Rest 24 hours.
MACERATE: 4 weeks in a cool, dark cupboard. Sniff weekly — it turns from sharp pine to warm burnt sugar.
DILUTE: 1 part concentrate to 4 parts perfumer's alcohol = 20% oil, eau de parfum strength.
WEAR: 2 sprays on warm skin (wrists, neck). Store upright, away from light. Keeps 12 months.`;

if (RECIPE.length < 1 || RECIPE.length > 1000) {
  throw new Error(`Recipe is ${RECIPE.length} chars; gate requires 1-1000.`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", RECIPE, "utf8");
console.log(`Wrote /output/entry.txt (${RECIPE.length} chars).`);
