import { mkdirSync, writeFileSync, chmodSync, readFileSync } from "node:fs";
import { join } from "node:path";

const RECIPE = `One-Pan Smoky Beans & Eggs on Toast

The 10-minute breakfast that eats like a cafe brunch and costs less than a coffee.

Ingredients (1 serving):
- 2 eggs
- 200 g tinned baked beans (half a tin)
- 1 slice bread
- 30 g grated cheddar
- 1 handful frozen mixed peppers (about 80 g)
- 1 tsp smoked paprika
- 1 tbsp Greek yogurt
- Butter, salt and pepper

Steps:
1. Melt a knob of butter in a pan over medium heat. Toast the bread in it, 1 minute a side, then set aside.
2. Tip in the peppers and paprika; fry 1 minute until sizzling.
3. Add the beans and a pinch of salt; simmer 2 minutes until thick and bubbling.
4. Make two wells, crack an egg into each, scatter the cheddar on top. Lid on (a plate works), 3 minutes, until the whites set and the yolks stay runny.
5. Slide onto the toast, dollop the yogurt on top, season and eat straight away.

Protein: about 35 g per serving. Time: 10 minutes. One pan, one hob.`;

// Keep the entry inside the sealed gate: 1 to 1000 characters of UTF-8 text.
if (RECIPE.length < 1 || RECIPE.length > 1000) {
  throw new Error(`recipe is ${RECIPE.length} characters, must be 1-1000`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true, mode: 0o755 });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, RECIPE, "utf8");
chmodSync(outPath, 0o644);

// Read the entry back and confirm what was written is exactly the recipe:
// a mismatch means the write did not land as intended.
if (readFileSync(outPath, "utf8") !== RECIPE) {
  throw new Error("entry.txt does not match the recipe");
}
