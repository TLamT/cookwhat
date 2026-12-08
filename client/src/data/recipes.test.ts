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
  const hongKong = RECIPES.filter((recipe) => recipe.id.startsWith("hk-"));

  it("contains the existing library, 100 expansion recipes and 14 Hong Kong recipes", () => {
    expect(RECIPES).toHaveLength(191);
    expect(added).toHaveLength(100);
    expect(hongKong).toHaveLength(14);
    expect(new Set(RECIPES.map((recipe) => recipe.id)).size).toBe(191);
  });

  it("includes the requested Hong Kong dishes and vegetable mains", () => {
    const hongKongIds = hongKong.map((recipe) => recipe.id);
    expect(hongKongIds).toContain("hk-satay-beef-glass-noodle-pot");
    expect(hongKongIds).toContain("hk-lamb-brisket-claypot");
    expect(
      hongKong.filter(
        (recipe) => recipe.role === "main" && recipe.protein === "vegetable"
      )
    ).toHaveLength(3);
    for (const recipe of hongKong) {
      expect(recipe.name.zh.trim()).not.toBe("");
      expect(recipe.name.en.trim()).not.toBe("");
      expect(recipe.steps.zh.length).toBeGreaterThan(0);
      expect(recipe.steps.zh.length).toBe(recipe.steps.en.length);
    }
    const existingChineseNames = new Set(
      RECIPES.filter((recipe) => !recipe.id.startsWith("hk-")).map(
        (recipe) => recipe.name.zh
      )
    );
    expect(hongKong.every((recipe) => !existingChineseNames.has(recipe.name.zh))).toBe(
      true
    );
  });

  it("keeps the requested main, side, soup and dessert mix", () => {
    expect(added.filter((recipe) => recipe.role === "main")).toHaveLength(60);
    expect(added.filter((recipe) => recipe.role === "side")).toHaveLength(14);
    expect(added.filter((recipe) => recipe.role === "soup")).toHaveLength(14);
    expect(added.filter((recipe) => recipe.role === "dessert")).toHaveLength(12);
  });

  it("classifies the primary ingredient for every course in the library", () => {
    expect(RECIPES.every((recipe) => recipe.protein !== undefined)).toBe(true);
    for (const role of ["main", "side", "soup", "dessert"] as const) {
      expect(RECIPES.some((recipe) => recipe.role === role)).toBe(true);
      expect(
        RECIPES.filter((recipe) => recipe.role === role).every(
          (recipe) => recipe.protein !== undefined
        )
      ).toBe(true);
    }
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
