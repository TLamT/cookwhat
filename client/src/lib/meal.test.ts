import { describe, expect, it } from "vitest";
import {
  CATEGORIES,
  DESSERT_RECIPES,
  MAIN_RECIPES,
  RECIPES,
  SIDE_RECIPES,
  SOUP_RECIPES,
  isSpicyRecipe,
  type Recipe,
} from "@/data/recipes";
import {
  availableSpicePreferences,
  cheapestMealCost,
  maxDishesForMeal,
  generateMeal,
  mealCost,
  mealMatchesPreferences,
  mealToShoppingItems,
  maxSideDishesForServings,
  mealSides,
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

function combinations<T>(
  items: T[],
  count: number,
  start = 0,
  prefix: T[] = []
): T[][] {
  if (count === 0) return [prefix];
  return items.slice(start).flatMap((item, index) =>
    combinations(items, count - 1, start + index + 1, [...prefix, item])
  );
}

function totalDishCount(meal: Meal): number {
  return 1 + mealSides(meal).length + Number(Boolean(meal.soup)) + Number(Boolean(meal.dessert));
}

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
  { cuisine: "chinese", proteins: ["vegetable"] },
  { cuisine: "all", proteins: ["vegetable"] },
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

  it("chooses the most affordable side count, then uses as much budget as possible", () => {
    const servings = 2;
    const budget = 500;
    const sidePool = SIDE_RECIPES;
    let expectedSideCount = 0;
    let highestAffordable = -1;
    for (
      let count = maxSideDishesForServings(servings, sidePool.length);
      count >= 1;
      count -= 1
    ) {
      const totals = MAIN_RECIPES.flatMap((main) =>
        combinations(sidePool, count).map(
          (sides) =>
            scaledCost(main, servings) +
            sides.reduce((total, side) => total + scaledCost(side, servings), 0)
        )
      ).filter((total) => total <= budget);
      if (totals.length > 0) {
        expectedSideCount = count;
        highestAffordable = Math.max(...totals);
        break;
      }
    }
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
    expect(mealSides(result.meal)).toHaveLength(expectedSideCount);
  });

  it("raises the side-dish cap with household size and budget", () => {
    expect(maxSideDishesForServings(1)).toBe(2);
    expect(maxSideDishesForServings(2)).toBe(2);
    expect(maxSideDishesForServings(3)).toBe(3);
    expect(maxSideDishesForServings(4)).toBe(3);
    expect(maxSideDishesForServings(5)).toBe(4);
    expect(maxSideDishesForServings(8)).toBe(5);

    const result = generateMeal({
      servings: 8,
      budget: 5000,
      locked: noLocks,
      current: startingMeal,
      includeSoup: true,
      includeDessert: true,
    });
    expect(result.withinBudget).toBe(true);
    expect(mealSides(result.meal)).toHaveLength(5);
    expect(new Set(mealSides(result.meal).map((recipe) => recipe.id)).size).toBe(5);
  });

  it("uses the automatic total dish count by default and lets users exceed its cap", () => {
    const common = {
      servings: 4,
      budget: 5000,
      locked: noLocks,
      current: startingMeal,
      includeSoup: false,
      includeDessert: false,
    };
    const automatic = generateMeal(common);
    const selected = generateMeal({ ...common, preferredDishCount: 1 });
    const aboveAutomaticCap = generateMeal({
      ...common,
      servings: 2,
      preferredDishCount: 5,
    });
    expect(mealSides(automatic.meal)).toHaveLength(3);
    expect(totalDishCount(automatic.meal)).toBe(4);
    expect(mealSides(selected.meal)).toHaveLength(0);
    expect(totalDishCount(selected.meal)).toBe(1);
    expect(maxSideDishesForServings(2)).toBe(2);
    expect(mealSides(aboveAutomaticCap.meal)).toHaveLength(4);
    expect(totalDishCount(aboveAutomaticCap.meal)).toBe(5);
  });

  it("reduces a selected side count when the budget cannot cover it", () => {
    const servings = 4;
    const oneSideMinimum = cheapestMealCost(
      servings,
      noLocks,
      startingMeal,
      false,
      false,
      undefined,
      2
    );
    const result = generateMeal({
      servings,
      budget: oneSideMinimum,
      locked: noLocks,
      current: startingMeal,
      includeSoup: false,
      includeDessert: false,
      preferredDishCount: 3,
    });
    expect(result.withinBudget).toBe(true);
    expect(result.total).toBe(oneSideMinimum);
    expect(mealSides(result.meal)).toHaveLength(1);
  });

  it("reduces a large manual count to the number the budget can afford", () => {
    const servings = 2;
    const threeSideBudget = cheapestMealCost(
      servings,
      noLocks,
      startingMeal,
      false,
      false,
      undefined,
      4
    );
    const result = generateMeal({
      servings,
      budget: threeSideBudget,
      locked: noLocks,
      current: startingMeal,
      includeSoup: false,
      includeDessert: false,
      preferredDishCount: SIDE_RECIPES.length + 1,
    });
    expect(result.withinBudget).toBe(true);
    expect(result.total).toBe(threeSideBudget);
    expect(mealSides(result.meal)).toHaveLength(3);
    expect(mealSides(result.meal).length).toBeLessThan(SIDE_RECIPES.length);
  });

  it("reduces the side count when the budget only covers a basic meal", () => {
    const servings = 8;
    const minimum = cheapestMealCost(
      servings,
      noLocks,
      startingMeal,
      false,
      false
    );
    const result = generateMeal({
      servings,
      budget: minimum,
      locked: noLocks,
      current: startingMeal,
      includeSoup: false,
      includeDessert: false,
    });
    expect(result.withinBudget).toBe(true);
    expect(mealSides(result.meal)).toHaveLength(1);
    expect(result.total).toBe(minimum);
  });

  it("keeps individually locked side dishes when generating the rest", () => {
    const lockedSide = SIDE_RECIPES.find(
      (recipe) => recipe.id !== startingMeal.side!.id
    )!;
    const current = { ...startingMeal, extraSides: [lockedSide] };
    const result = generateMeal({
      servings: 4,
      budget: 5000,
      locked: { ...noLocks, sideIds: [lockedSide.id] },
      current,
      includeSoup: false,
      includeDessert: false,
    });
    expect(mealSides(result.meal).some((recipe) => recipe.id === lockedSide.id)).toBe(true);
    expect(new Set(mealSides(result.meal).map((recipe) => recipe.id)).size).toBe(
      mealSides(result.meal).length
    );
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

  it("counts the main, sides, selected soup and dessert in the manual total", () => {
    const result = generateMeal({
      servings: 2,
      budget: 5000,
      locked: noLocks,
      current: startingMeal,
      includeSoup: true,
      includeDessert: true,
      preferredDishCount: 4,
    });
    expect(totalDishCount(result.meal)).toBe(4);
    expect(result.meal.soup).toBeDefined();
    expect(result.meal.dessert).toBeDefined();
    expect(mealSides(result.meal)).toHaveLength(1);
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
    expect(result.meal.side?.cuisine).toBe("international");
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

  it("filters the Chinese recipe library to vegetable mains", () => {
    const vegetableMains = MAIN_RECIPES.filter(
      (recipe) => recipe.cuisine === "chinese" && recipe.protein === "vegetable"
    );
    expect(vegetableMains.map((recipe) => recipe.id)).toContain(
      "hk-fish-fragrant-eggplant-tofu-pot"
    );
    expect(vegetableMains.map((recipe) => recipe.id)).toContain(
      "new-mushroom-tofu-braise"
    );

    const result = generateMeal({
      servings: 2,
      budget: 1000,
      locked: noLocks,
      current: startingMeal,
      includeSoup: false,
      includeDessert: false,
      preferences: { cuisine: "chinese", proteins: ["vegetable"] },
    });
    expect(result.meal.main.protein).toBe("vegetable");
    expect(result.meal.main.cuisine).toBe("chinese");
    expect(
      [result.meal.main, ...mealSides(result.meal)].every(
        (recipe) => recipe.protein === "vegetable"
      )
    ).toBe(true);
  });

  it("requires every selected course to match the chosen ingredient category", () => {
    const beef = { cuisine: "all", proteins: ["beef"] } as const;
    const result = generateMeal({
      servings: 2,
      budget: 5000,
      locked: noLocks,
      current: startingMeal,
      includeSoup: true,
      includeDessert: false,
      preferences: beef,
      preferredDishCount: 2,
    });
    const active = [result.meal.main, ...mealSides(result.meal), result.meal.soup].filter(
      (recipe): recipe is Recipe => recipe !== undefined
    );
    expect(maxDishesForMeal(beef, true, false)).toBe(2);
    expect(totalDishCount(result.meal)).toBe(2);
    expect(active).toHaveLength(2);
    expect(active.every((recipe) => recipe.protein === "beef")).toBe(true);
    expect(result.meal.dessert).toBeUndefined();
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
      const active = [
        result.meal.main,
        ...mealSides(result.meal),
        result.meal.soup,
        result.meal.dessert,
      ].filter((recipe): recipe is Recipe => recipe !== undefined);
      expect(
        active.every(
          (recipe) =>
            recipe.protein !== undefined &&
            choice.proteins.includes(recipe.protein as (typeof choice.proteins)[number])
        )
      ).toBe(true);
    }
    if (choice.cuisine !== "all") {
      if (result.meal.side) expect(result.meal.side.cuisine).toBe(choice.cuisine);
      expect(
        mealSides(result.meal).every((recipe) => recipe.cuisine === choice.cuisine)
      ).toBe(true);
      if (result.meal.soup) expect(result.meal.soup.cuisine).toBe(choice.cuisine);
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
    const extraSide = SIDE_RECIPES.find(
      (recipe) => recipe.id !== startingMeal.side!.id
    )!;
    const mealWithExtraSide: Meal = {
      ...mealWithoutOptionalCourses,
      extraSides: [extraSide],
    };
    const baseItems = mealToShoppingItems(mealWithoutOptionalCourses, 2);
    const dessertItems = mealToShoppingItems(mealWithDessert, 2);
    const extraSideItems = mealToShoppingItems(mealWithExtraSide, 2);
    const trackedIngredient = extraSide.ingredients[0];
    const baseQty =
      baseItems.find(
        (item) =>
          item.name.zh === trackedIngredient.name.zh &&
          item.unit.zh === trackedIngredient.unit.zh &&
          item.kind === "ingredient"
      )?.qty ?? 0;
    const extraSideQty =
      extraSideItems.find(
        (item) =>
          item.name.zh === trackedIngredient.name.zh &&
          item.unit.zh === trackedIngredient.unit.zh &&
          item.kind === "ingredient"
      )?.qty ?? 0;
    expect(dessertItems.length).toBeGreaterThanOrEqual(baseItems.length);
    expect(extraSideQty).toBeGreaterThan(baseQty);
    expect(() => mealToShoppingItems(mealWithoutOptionalCourses, 2)).not.toThrow();
  });
});
