import { describe, expect, it } from "vitest";
import { isSpicyRecipe, RECIPES, RECIPE_MAP } from "@/data/recipes";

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

describe("expanded bilingual recipe library", () => {
  const added = RECIPES.filter((recipe) => recipe.id.startsWith("new-"));

  it("contains the original 77 recipes plus 100 unique new recipes", () => {
    expect(RECIPES).toHaveLength(177);
    expect(added).toHaveLength(100);
    expect(new Set(RECIPES.map((recipe) => recipe.id)).size).toBe(177);
  });

  it("keeps the requested main, side, soup and dessert mix", () => {
    expect(added.filter((recipe) => recipe.role === "main")).toHaveLength(60);
    expect(added.filter((recipe) => recipe.role === "side")).toHaveLength(14);
    expect(added.filter((recipe) => recipe.role === "soup")).toHaveLength(14);
    expect(added.filter((recipe) => recipe.role === "dessert")).toHaveLength(12);
  });

  it("provides complete Chinese and English recipe content", () => {
    for (const recipe of added) {
      for (const field of [recipe.name, recipe.description, recipe.tip]) {
        expect(field.zh.trim()).not.toBe("");
        expect(field.en.trim()).not.toBe("");
      }
      expect(recipe.ingredients.length).toBeGreaterThan(0);
      expect(recipe.seasonings.length).toBeGreaterThan(0);
      expect(recipe.steps.zh.length).toBeGreaterThan(0);
      expect(recipe.steps.zh.length).toBe(recipe.steps.en.length);
      for (const item of [...recipe.ingredients, ...recipe.seasonings]) {
        expect(item.name.zh.trim()).not.toBe("");
        expect(item.name.en.trim()).not.toBe("");
      }
    }
  });
});
