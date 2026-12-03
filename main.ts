import * as fs from "node:fs";
import * as path from "node:path";

const ENTRY = `SMOKY GARLIC-BUTTER FRIED RICE (serves 2). Rice: 3 cups day-old jasmine rice, cold. Sauce: 2 tbsp soy, 1 tbsp oyster sauce, 1 tsp fish sauce, 1 tsp sugar, 1 tsp sesame oil. Protein: 150g diced chicken thigh. Veg: 100g frozen peas and carrots. Egg: 2, beaten. Aromatics: 4 garlic cloves, 2 spring onions, 1 tbsp grated ginger, 1 tbsp butter. 1) Wok on high 2 min until smoking; oil, chicken 3 min until browned; remove. 2) Butter, garlic, ginger 30 sec; egg in, scramble 1 min. 3) Rice in, press and fry 3 min on high; sauce over, toss 2 min. 4) Chicken, peas and carrots back in, 2 min; spring onions, rest 1 min. Variations: swap chicken for prawns and add chilli; or go veggie with mushrooms and extra egg. Tips: cold rice only; never crowd the wok; high heat, no stirring for the first minute so grains crisp.`;

// Gate: entry must be 1-1000 chars, one complete recipe.
if (ENTRY.length < 1 || ENTRY.length > 1000) {
  throw new Error(`entry violates gate: ${ENTRY.length} chars`);
}
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "entry.txt"), ENTRY, "utf8");
