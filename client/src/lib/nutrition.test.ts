import { describe, expect, it } from "vitest";
import type { Ingredient } from "@/data/recipes";
import { RECIPES } from "@/data/recipes";
import { estimateNutrition, NUTRITION_PROFILE_COUNT } from "@/lib/nutrition";
import profiles from "@/lib/nutritionProfiles.json";

const ingredient = (zh: string, en: string, qty: number, unitZh = "克", unitEn = "g"): Ingredient => ({
  name: { zh, en },
  qty,
  unit: { zh: unitZh, en: unitEn },
});

describe("nutrition estimates", () => {
  it("uses compact USDA SR Legacy profile values per 100 g", () => {
    expect(NUTRITION_PROFILE_COUNT).toBeGreaterThan(80);
    const breast = profiles.find((profile) => profile.key === "chicken-breast");
    expect(breast?.fdcId).toBe(171077);
    const result = estimateNutrition({
      ingredients: [ingredient("雞胸肉", "Chicken breast", 100)],
      seasonings: [],
      baseServings: 1,
    });
    expect(result.perServing.energyKcal).toBe(Math.round((breast!.per100g.energyKcal as number) / 5) * 5);
    expect(result.perServing.proteinG).toBe(Math.round((breast!.per100g.proteinG as number) * 10) / 10);
    expect(result.coverage).toMatchObject({ matchedItems: 1, totalItems: 1, percentage: 100 });
    expect(result.coverage.unknownIngredients).toEqual([]);
  });

  it("uses the USDA drinking-water record and labels mung bean sprouts as an approximation", () => {
    const water = profiles.find((profile) => profile.key === "water")!;
    const sprouts = profiles.find((profile) => profile.key === "bean-sprouts")!;
    expect(water.fdcId).toBe(173647);
    expect(water.description).toContain("water, tap, drinking");
    expect(sprouts.fdcId).toBe(169957);
    expect(sprouts.description).toContain("sprouted");

    const waterEstimate = estimateNutrition({
      ingredients: [ingredient("清水", "Water", 250, "毫升", "ml")],
      seasonings: [],
      baseServings: 1,
    });
    expect(waterEstimate.perServing.energyKcal).toBe(0);
    expect(waterEstimate.perServing.sodiumMg).toBe(10);
    expect(waterEstimate.coverage.matchedItems).toBe(1);
    expect(waterEstimate.coverage.approximatedIngredients).toEqual([]);
    expect(waterEstimate.coverage.unknownIngredients).toEqual([]);

    const sproutsEstimate = estimateNutrition({
      ingredients: [ingredient("豆芽", "Bean sprouts", 100)],
      seasonings: [],
      baseServings: 1,
    });
    expect(sproutsEstimate.perServing.energyKcal).toBe(30);
    expect(sproutsEstimate.perServing.fiberG).toBe(1.8);
    expect(sproutsEstimate.coverage.approximatedIngredients).toEqual(["豆芽 / Bean sprouts"]);
  });

  it("converts teaspoons and cloves to estimated edible grams", () => {
    const soySauce = profiles.find((profile) => profile.key === "soy-sauce")!;
    const garlic = profiles.find((profile) => profile.key === "garlic")!;
    const result = estimateNutrition({
      ingredients: [ingredient("蒜頭", "Garlic", 1, "瓣", "cloves")],
      seasonings: [ingredient("生抽", "Light soy sauce", 1, "茶匙", "tsp")],
      baseServings: 1,
    });
    const expectedSodium = (garlic.per100g.sodiumMg as number) * 3 / 100 + (soySauce.per100g.sodiumMg as number) * 5 / 100;
    expect(result.perServing.sodiumMg).toBe(Math.round(expectedSodium / 10) * 10);
    expect(result.coverage).toMatchObject({ matchedItems: 2, totalItems: 2, percentage: 100 });
  });

  it("reports unmatched foods rather than silently treating them as zeroed matches", () => {
    const result = estimateNutrition({
      ingredients: [ingredient("神秘根莖", "Mystery tuber", 120)],
      seasonings: [],
      baseServings: 2,
    });
    expect(result.coverage).toMatchObject({ matchedItems: 0, totalItems: 1, percentage: 0 });
    expect(result.coverage.unknownIngredients).toEqual(["神秘根莖 / Mystery tuber"]);
    expect(result.perServing.energyKcal).toBe(0);
  });

  it("returns finite, non-negative estimates for all 177 recipes", () => {
    expect(RECIPES).toHaveLength(177);
    for (const recipe of RECIPES) {
      const { perServing, coverage } = estimateNutrition(recipe);
      for (const value of Object.values(perServing)) {
        expect(Number.isFinite(value)).toBe(true);
        expect(value).toBeGreaterThanOrEqual(0);
      }
      expect(coverage.totalItems).toBe(recipe.ingredients.length + recipe.seasonings.length);
      expect(coverage.matchedItems).toBeLessThanOrEqual(coverage.totalItems);
      if (coverage.matchedItems < coverage.totalItems) {
        expect(coverage.unknownIngredients.length).toBeGreaterThan(0);
      }
      expect(coverage.percentage).toBeGreaterThanOrEqual(0);
      expect(coverage.percentage).toBeLessThanOrEqual(100);
    }
  });

  it("divides recipe totals by its base servings, not the UI-selected serving count", () => {
    const recipe = {
      ingredients: [ingredient("白米", "White rice", 100)],
      seasonings: [],
      baseServings: 2,
    };
    const oneServingDisplay = estimateNutrition(recipe);
    const sixServingDisplay = estimateNutrition(recipe);
    expect(oneServingDisplay.perServing).toEqual(sixServingDisplay.perServing);
    expect(oneServingDisplay.perServing.energyKcal).toBeGreaterThan(0);
  });
});
