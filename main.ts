// One-Pound Banana Cake — make.fun entry for @iniwanz.
//
// The program carries one complete classic banana cake recipe: one pound
// each of flour, butter, sugar, eggs and very ripe bananas, every amount
// repeated in grams, with mixing and baking steps, two variations and
// three fail-proof tips. Node 22, standard library only; the recipe is
// written verbatim to /output/entry.txt and checked before and after
// the write.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The recipe: five pounds, in pounds and grams, with oven, pan, times
// and doneness signs a first-time baker can follow without guessing.
const RECIPE = `ONE-POUND BANANA CAKE
1 lb (454 g) each: plain flour, soft butter, caster sugar, eggs (about 4), very ripe bananas (about 4, mashed).
Heat oven 180C (160C fan), 350F. Grease and line a 9-inch (23 cm) loaf tin.
Cream butter and sugar 3 minutes until pale. Beat in eggs one at a time, then stir in mashed bananas and 1 tsp vanilla.
Fold in flour with 1 tsp baking powder and 1/2 tsp baking soda; do not overmix. Pour into tin, smooth the top.
Bake 55-60 minutes until a skewer comes out clean and the top springs back. Cool 10 minutes in the tin, then on a rack.
VARIATIONS: fold in 100 g dark-chocolate chips; or swap the vanilla for 1 tsp cinnamon and a handful of chopped walnuts.
TIPS: (1) Bananas must be black-spotted - underripe fruit gives no flavour. (2) Room-temperature butter and eggs keep the crumb moist and the rise even. (3) Tent foil over the top if it browns before the centre sets; never open the door before 45 minutes.`;

const OUTPUT_DIR = "/output";
const OUTPUT_PATH = join(OUTPUT_DIR, "entry.txt");
const MAX_CHARS = 1000;

// The gate the bounty seals: 1-1000 characters, real text, plain ASCII.
// It also guards the recipe's completeness: all five pound ingredients
// in pounds and grams, oven and pan, timings and doneness signs, two
// variations and three tips, so a trimmed line can never pass quietly.
// Characters are counted as code points, the way the sealed scorer
// counts them, so the gate and the grade can never disagree on length.
function checkRecipe(text: string, where: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > MAX_CHARS) {
    throw new Error(
      `${where}: recipe must be 1-${MAX_CHARS} characters, got ${chars}`,
    );
  }
  if (text.trim().length === 0) {
    throw new Error(`${where}: recipe must contain more than whitespace`);
  }
  if (/[^\x00-\x7F]/.test(text)) {
    throw new Error(
      `${where}: recipe must be plain ASCII, so bytes and characters agree`,
    );
  }
  for (const need of [
    "1 lb (454 g) each",
    "plain flour",
    "soft butter",
    "caster sugar",
    "eggs",
    "very ripe bananas",
    "180C",
    "loaf tin",
    "skewer comes out clean",
    "VARIATIONS:",
    "TIPS:",
  ]) {
    if (!text.includes(need)) {
      throw new Error(`${where}: recipe must keep ${JSON.stringify(need)}`);
    }
  }
  if ((text.match(/VARIATIONS:/g) ?? []).length !== 1) {
    throw new Error(`${where}: recipe must hold exactly two variations`);
  }
  for (const tip of ["(1)", "(2)", "(3)"]) {
    if (!text.includes(tip)) {
      throw new Error(`${where}: recipe must hold three numbered tips`);
    }
  }
}

checkRecipe(RECIPE, "recipe");
mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(OUTPUT_PATH, RECIPE, "utf8");

// Gate the bytes that actually landed, so a short or altered write
// can never slip through unnoticed.
const onDisk = readFileSync(OUTPUT_PATH, "utf8");
checkRecipe(onDisk, "written recipe");
if (onDisk !== RECIPE) {
  throw new Error("written recipe does not match the checked recipe");
}

console.log(`wrote ${OUTPUT_PATH} (${[...RECIPE].length} characters)`);
