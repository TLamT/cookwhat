import { describe, expect, it } from "vitest";
import {
  CATEGORIES,
  DESSERT_RECIPES,
  MAIN_RECIPES,
  RECIPES,
  SIDE_RECIPES,
  SOUP_RECIPES,
  isSpicyRecipe,
} from "@/data/recipes";
import {
  availableSpicePreferences,
  cheapestMealCost,
  generateMeal,
  mealCost,
  mealMatchesPreferences,
  mealToShoppingItems,
  scaledCost,
  type LockedMap,
  type Meal,
  type MealPreferences,
} from "@/lib/meal";

const noLocks: LockedMap = {
  main: false,
  side: false,
  soup: false,
  dessert: false,
};
const startingMeal: Meal = {
  main: MAIN_RECIPES[0],
  side: SIDE_RECIPES[0],
  soup: SOUP_RECIPES[0],
};

const preferences: MealPreferences[] = [
  { cuisine: "chinese", proteins: [] },
  { cuisine: "western", proteins: [] },
  { cuisine: "all", proteins: ["pork"] },
  { cuisine: "all", proteins: ["beef"] },
  { cuisine: "all", proteins: ["chicken"] },
  { cuisine: "all", proteins: ["seafood"] },
  { cuisine: "western", proteins: ["beef"] },
  { cuisine: "chinese", proteins: ["chicken"] },
  { cuisine: "chinese", proteins: ["pork"] },
  { cuisine: "chinese", proteins: ["beef"] },
  { cuisine: "chinese", proteins: ["seafood"] },
  { cuisine: "western", proteins: ["pork"] },
  { cuisine: "western", proteins: ["chicken"] },
  { cuisine: "western", proteins: ["seafood"] },
  { cuisine: "international", proteins: [] },
  { cuisine: "international", proteins: ["lamb"] },
  { cuisine: "all", proteins: ["lamb"] },
  { cuisine: "all", proteins: ["beef", "chicken"] },
];

describe("meal options", () => {
  it("classifies truffle pasta separately and excludes pasta water from shopping", () => {
    const pasta = RECIPES.find(
      (recipe) => recipe.id === "italian-black-truffle-tagliolini"
    )!;
    const category = CATEGORIES.find((item) => item.key === "pasta");
    expect(pasta.category).toBe("pasta");
    expect(category?.label).toEqual({ zh: "意粉", en: "Pasta" });
    expect(
      mealToShoppingItems({ main: pasta, side: startingMeal.side }, 2).some(
        (item) => item.name.zh.includes("意粉水") || item.name.en.includes("pasta water")
      )
    ).toBe(false);
  });

  it("chooses the highest-cost combination that stays within the budget", () => {
    const servings = 2;
    const budget = 500;
    const sides = SIDE_RECIPES.filter(
      (recipe) => recipe.category === "vegetable" || recipe.category === "egg"
    );
    const highestAffordable = Math.max(
      ...MAIN_RECIPES.flatMap((main) =>
        sides.map((side) => scaledCost(main, servings) + scaledCost(side, servings))
      ).filter((total) => total <= budget)
    );
    const result = generateMeal({
      servings,
      budget,
      locked: noLocks,
      current: startingMeal,
      includeSoup: false,
      includeDessert: false,
    });
    expect(result.withinBudget).toBe(true);
    expect(result.total).toBe(highestAffordable);
  });

  it("detects when the current meal no longer matches updated preferences", () => {
    expect(
      mealMatchesPreferences(
        startingMeal,
        { cuisine: "western", proteins: [] },
        true,
        false
      )
    ).toBe(false);
    expect(
      mealMatchesPreferences(
        startingMeal,
        { cuisine: "all", proteins: [] },
        true,
        false
      )
    ).toBe(true);
  });

  it("filters only the main dish by spice and includes that filter in budget estimates", () => {
    const spicyMain = MAIN_RECIPES.find(isSpicyRecipe)!;
    const mildMain = MAIN_RECIPES.find((recipe) => !isSpicyRecipe(recipe))!;
    const mildSide = SIDE_RECIPES.find((recipe) => !isSpicyRecipe(recipe))!;
    const spicyPreferences = {
      cuisine: "all",
      proteins: [],
      spice: "spicy",
    } as const;

    expect(
      mealMatchesPreferences(
        { main: spicyMain, side: mildSide },
        spicyPreferences,
        false,
        false
      )
    ).toBe(true);
    expect(
      mealMatchesPreferences(
        { main: mildMain, side: mildSide },
        spicyPreferences,
        false,
        false
      )
    ).toBe(false);

    const minimum = cheapestMealCost(
      2,
      noLocks,
      startingMeal,
      false,
      false,
      spicyPreferences
    );
    const result = generateMeal({
      servings: 2,
      budget: minimum,
      locked: noLocks,
      current: startingMeal,
      includeSoup: false,
      includeDessert: false,
      preferences: spicyPreferences,
    });
    expect(isSpicyRecipe(result.meal.main)).toBe(true);
    expect(result.withinBudget).toBe(true);
    expect(result.total).toBe(minimum);
  });

  it.each(["spicy", "mild"] as const)(
    "generates a %s main dish when that spice level is selected",
    (spice) => {
      const result = generateMeal({
        servings: 2,
        budget: 5000,
        locked: noLocks,
        current: startingMeal,
        includeSoup: true,
        includeDessert: true,
        preferences: { cuisine: "all", proteins: [], spice },
      });
      expect(isSpicyRecipe(result.meal.main)).toBe(spice === "spicy");
    }
  );

  it("disables spice choices unavailable for the selected cuisine and main ingredients", () => {
    expect(
      availableSpicePreferences({ cuisine: "western", proteins: [] })
    ).toEqual(["all", "mild"]);
    expect(
      availableSpicePreferences({ cuisine: "chinese", proteins: ["beef"] })
    ).toEqual(["all", "mild"]);
  });

  it("omits both optional courses when disabled", () => {
    const result = generateMeal({
      servings: 2,
      budget: 1000,
      locked: noLocks,
      current: startingMeal,
      includeSoup: false,
      includeDessert: false,
    });
    expect(result.meal.main).toBeDefined();
    expect(result.meal.side).toBeDefined();
    expect(result.meal.soup).toBeUndefined();
    expect(result.meal.dessert).toBeUndefined();
    expect(result.total).toBe(mealCost(result.meal, 2));
  });

  it("can add dessert without soup and both optional courses together", () => {
    const dessertMeal = generateMeal({
      servings: 2,
      budget: 1000,
      locked: noLocks,
      current: startingMeal,
      includeSoup: false,
      includeDessert: true,
    }).meal;
    expect(dessertMeal.soup).toBeUndefined();
    expect(DESSERT_RECIPES).toContain(dessertMeal.dessert);

    const fullMeal = generateMeal({
      servings: 2,
      budget: 1000,
      locked: noLocks,
      current: startingMeal,
      includeSoup: true,
      includeDessert: true,
    }).meal;
    expect(SOUP_RECIPES).toContain(fullMeal.soup);
    expect(DESSERT_RECIPES).toContain(fullMeal.dessert);
  });

  it("keeps dessert selection and minimum cost within the chosen cuisine", () => {
    const western = { cuisine: "western", proteins: [] } as const;
    const minimum = cheapestMealCost(
      2,
      noLocks,
      startingMeal,
      false,
      true,
      western
    );
    const result = generateMeal({
      servings: 2,
      budget: minimum,
      locked: noLocks,
      current: startingMeal,
      includeSoup: false,
      includeDessert: true,
      preferences: western,
    });
    expect(result.withinBudget).toBe(true);
    expect(result.meal.dessert?.cuisine).toBe("western");
    expect(result.total).toBeLessThanOrEqual(minimum);
  });

  it("builds an international meal with matching soup, side and dessert", () => {
    const result = generateMeal({
      servings: 2,
      budget: 5000,
      locked: noLocks,
      current: startingMeal,
      includeSoup: true,
      includeDessert: true,
      preferences: { cuisine: "international", proteins: [] },
    });
    expect(result.meal.main.cuisine).toBe("international");
    expect(result.meal.side.cuisine).toBe("international");
    expect(result.meal.soup?.cuisine).toBe("international");
    expect(result.meal.dessert?.cuisine).toBe("international");
  });

  it("does not let an incompatible locked dish override cuisine or protein preferences", () => {
    const lockedChineseMain = MAIN_RECIPES.find(
      (recipe) => recipe.cuisine === "chinese"
    )!;
    const current = { ...startingMeal, main: lockedChineseMain };
    const result = generateMeal({
      servings: 2,
      budget: 1000,
      locked: { ...noLocks, main: true },
      current,
      includeSoup: false,
      includeDessert: false,
      preferences: { cuisine: "western", proteins: ["beef"] },
    });
    expect(result.meal.main.cuisine).toBe("western");
    expect(result.meal.main.protein).toBe("beef");
  });

  it.each(preferences)("keeps generated dishes within $cuisine/$proteins preference", (choice) => {
    const result = generateMeal({
      servings: 2,
      budget: 1000,
      locked: noLocks,
      current: startingMeal,
      includeSoup: true,
      includeDessert: false,
      preferences: choice,
    });
    if (choice.cuisine !== "all") {
      expect(result.meal.main.cuisine).toBe(choice.cuisine);
    } else {
      expect(["chinese", "western", "international"]).toContain(
        result.meal.main.cuisine
      );
    }
    if (choice.proteins.length > 0) {
      expect(choice.proteins).toContain(result.meal.main.protein);
    }
    if (choice.cuisine !== "all") {
      expect(result.meal.side.cuisine).toBe(choice.cuisine);
      expect(result.meal.soup?.cuisine).toBe(choice.cuisine);
    }
  });

  it.each(preferences)("calculates a feasible minimum for $cuisine/$proteins", (choice) => {
    const minimum = cheapestMealCost(
      2,
      noLocks,
      startingMeal,
      false,
      false,
      choice
    );
    const result = generateMeal({
      servings: 2,
      budget: minimum,
      locked: noLocks,
      current: startingMeal,
      includeSoup: false,
      includeDessert: false,
      preferences: choice,
    });
    expect(result.withinBudget).toBe(true);
    expect(result.total).toBeLessThanOrEqual(minimum);
  });

  it("only turns selected course ingredients into shopping items", () => {
    const mealWithoutOptionalCourses: Meal = {
      main: startingMeal.main,
      side: startingMeal.side,
    };
    const mealWithDessert: Meal = {
      ...mealWithoutOptionalCourses,
      dessert: DESSERT_RECIPES[0],
    };
    const baseItems = mealToShoppingItems(mealWithoutOptionalCourses, 2);
    const dessertItems = mealToShoppingItems(mealWithDessert, 2);
    expect(dessertItems.length).toBeGreaterThanOrEqual(baseItems.length);
    expect(() => mealToShoppingItems(mealWithoutOptionalCourses, 2)).not.toThrow();
  });
});
