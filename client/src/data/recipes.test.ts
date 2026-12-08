import { describe, expect, it } from "vitest";
import { isSpicyRecipe, RECIPE_MAP } from "@/data/recipes";

describe("recipe spice classification", () => {
  it("recognizes recipes with explicit chili or Sichuan pepper ingredients", () => {
    expect(isSpicyRecipe(RECIPE_MAP["mapo-tofu"])).toBe(true);
    expect(isSpicyRecipe(RECIPE_MAP["thai-river-prawn-salad"])).toBe(true);
  });

  it("treats recipes without hot ingredients as not spicy", () => {
    expect(isSpicyRecipe(RECIPE_MAP["french-black-truffle-beef"])).toBe(false);
  });

  it("does not classify optional chili as spicy by default", () => {
    expect(isSpicyRecipe(RECIPE_MAP["garlic-butter-shrimp-pasta"])).toBe(false);
  });
});
