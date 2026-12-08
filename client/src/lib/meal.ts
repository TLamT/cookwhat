import {
  MAIN_RECIPES,
  SIDE_RECIPES,
  SOUP_RECIPES,
  DESSERT_RECIPES,
  isSpicyRecipe,
  type Cuisine,
  type CourseKey,
  type Protein,
  type Recipe,
} from "@/data/recipes";

export type LockedMap = Record<CourseKey, boolean>;
export interface Meal {
  main: Recipe;
  side: Recipe;
  soup?: Recipe;
  dessert?: Recipe;
}

export function scaledCost(recipe: Recipe, servings: number): number {
  return Math.round((recipe.cost * servings) / recipe.baseServings);
}

export function mealCost(meal: Meal, servings: number): number {
  return [meal.main, meal.side, meal.soup, meal.dessert]
    .filter((recipe): recipe is Recipe => recipe !== undefined)
    .reduce((total, recipe) => total + scaledCost(recipe, servings), 0);
}

export function formatCost(amount: number): string {
  return `HK$${Math.round(amount)}`;
}

function shuffle<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export type CuisinePreference = "all" | Cuisine;
export type ProteinPreference = Exclude<Protein, "other">;
export type SpicePreference = "all" | "spicy" | "mild";

export interface MealPreferences {
  cuisine: CuisinePreference;
  proteins: ProteinPreference[];
  spice?: SpicePreference;
}

export const DEFAULT_MEAL_PREFERENCES: MealPreferences = {
  cuisine: "all",
  proteins: [],
  spice: "all",
};

function eligibleMains(preferences: MealPreferences): Recipe[] {
  return MAIN_RECIPES.filter((recipe) => {
    const matchesCuisine =
      preferences.cuisine === "all" || recipe.cuisine === preferences.cuisine;
    const matchesProtein =
      preferences.proteins.length === 0 ||
      (recipe.protein !== undefined &&
        recipe.protein !== "other" &&
        preferences.proteins.includes(recipe.protein));
    return matchesCuisine && matchesProtein;
  });
}

function recipeMatchesSpice(recipe: Recipe, spice: SpicePreference): boolean {
  return spice === "all" || isSpicyRecipe(recipe) === (spice === "spicy");
}

export function availableSpicePreferences(
  preferences: MealPreferences
): SpicePreference[] {
  const mains = eligibleMains(preferences);
  const options: SpicePreference[] = ["all", "spicy", "mild"];
  return options.filter(
    (spice) =>
      spice === "all" || mains.some((recipe) => recipeMatchesSpice(recipe, spice))
  );
}

export function mealMatchesPreferences(
  meal: Meal,
  preferences: MealPreferences,
  includeSoup: boolean,
  includeDessert: boolean
): boolean {
  const activeRecipes = [
    meal.main,
    meal.side,
    ...(includeSoup && meal.soup ? [meal.soup] : []),
    ...(includeDessert && meal.dessert ? [meal.dessert] : []),
  ];
  const mainMatchesSpice = recipeMatchesSpice(
    meal.main,
    preferences.spice ?? "all"
  );
  return mainMatchesSpice && activeRecipes.every((recipe) => {
    const matchesCuisine =
      preferences.cuisine === "all" || recipe.cuisine === preferences.cuisine;
    const matchesProtein =
      recipe.role !== "main" ||
      preferences.proteins.length === 0 ||
      (recipe.protein !== undefined &&
        recipe.protein !== "other" &&
        preferences.proteins.includes(recipe.protein));
    return matchesCuisine && matchesProtein;
  });
}

function coursePools(preferences: MealPreferences = DEFAULT_MEAL_PREFERENCES) {
  const byCuisine = (pool: Recipe[]) =>
    preferences.cuisine === "all"
      ? pool
      : pool.filter((recipe) => recipe.cuisine === preferences.cuisine);
  const spice = preferences.spice ?? "all";
  const mains = eligibleMains(preferences).filter((recipe) =>
    recipeMatchesSpice(recipe, spice)
  );
  const vegetableSides = SIDE_RECIPES.filter(
    (recipe) => recipe.category === "vegetable"
  );
  const eggSides = SIDE_RECIPES.filter((recipe) => recipe.category === "egg");
  return {
    mains,
    sides: byCuisine([...vegetableSides, ...vegetableSides, ...eggSides]),
    soups: byCuisine(SOUP_RECIPES),
    desserts: byCuisine(DESSERT_RECIPES),
  };
}

export function cheapestMealCost(
  servings: number,
  locked?: LockedMap,
  current?: Meal,
  includeSoup = true,
  includeDessert = false,
  preferences: MealPreferences = DEFAULT_MEAL_PREFERENCES
): number {
  const pools = coursePools(preferences);
  const cheapest = (list: Recipe[], key: CourseKey) => {
    if (list.length === 0) return 0;
    const lockedRecipe = current?.[key];
    if (locked?.[key] && lockedRecipe && list.includes(lockedRecipe)) {
      return scaledCost(lockedRecipe, servings);
    }
    return Math.min(...list.map((recipe) => scaledCost(recipe, servings)));
  };
  return cheapest(pools.mains, "main") +
    cheapest(pools.sides, "side") +
    (includeSoup ? cheapest(pools.soups, "soup") : 0) +
    (includeDessert ? cheapest(pools.desserts, "dessert") : 0);
}

interface GenerateOptions {
  servings: number;
  budget: number;
  locked: LockedMap;
  current: Meal;
  includeSoup?: boolean;
  includeDessert?: boolean;
  preferences?: MealPreferences;
}

export interface GeneratedMeal {
  meal: Meal;
  total: number;
  withinBudget: boolean;
}

function optionsFor(
  key: CourseKey,
  pool: Recipe[],
  options: GenerateOptions
): Recipe[] {
  const current = options.current[key];
  if (options.locked[key] && current && pool.includes(current)) return [current];
  return pool;
}

export function generateMeal(options: GenerateOptions): GeneratedMeal {
  const { servings, budget } = options;
  const includeSoup = options.includeSoup ?? true;
  const includeDessert = options.includeDessert ?? false;
  const courseKeys: CourseKey[] = [
    "main",
    "side",
    ...(includeSoup ? ["soup" as const] : []),
    ...(includeDessert ? ["dessert" as const] : []),
  ];
  const pools = coursePools(options.preferences);
  const mainOptions = optionsFor("main", pools.mains, options);
  const sideOptions = optionsFor("side", pools.sides, options);
  const soupOptions = includeSoup
    ? optionsFor("soup", pools.soups, options)
    : [undefined];
  const dessertOptions = includeDessert
    ? optionsFor("dessert", pools.desserts, options)
    : [undefined];

  type Candidate = GeneratedMeal & { changed: number };
  let bestWithin: Candidate | undefined;
  let bestWithinCount = 0;
  let cheapest: Candidate | undefined;
  for (const main of mainOptions) {
    for (const side of sideOptions) {
      for (const soup of soupOptions) {
        for (const dessert of dessertOptions) {
          const meal: Meal = {
            main,
            side,
            ...(soup ? { soup } : {}),
            ...(dessert ? { dessert } : {}),
          };
          const total = mealCost(meal, servings);
          const changed = courseKeys.reduce((count, key) => {
            if (options.locked[key]) return count;
            return count +
              (meal[key]?.id !== options.current[key]?.id ? 1 : 0);
          }, 0);
          const candidate = {
            meal,
            total,
            withinBudget: total <= budget,
            changed,
          };
          if (!cheapest || total < cheapest.total) cheapest = candidate;
          if (total > budget) continue;

          if (
            !bestWithin ||
            total > bestWithin.total ||
            (total === bestWithin.total && changed > bestWithin.changed)
          ) {
            bestWithin = candidate;
            bestWithinCount = 1;
          } else if (
            total === bestWithin.total &&
            changed === bestWithin.changed
          ) {
            bestWithinCount += 1;
            if (Math.random() < 1 / bestWithinCount) bestWithin = candidate;
          }
        }
      }
    }
  }

  // Spend as much of the available budget as possible without exceeding it.
  // Reservoir sampling keeps ties random without retaining the full product.
  if (bestWithin) return bestWithin;
  if (!cheapest) {
    throw new Error("No meal combinations available for the selected preferences.");
  }
  return { ...cheapest, withinBudget: false };
}

export {
  formatQty,
  formatUnit,
  mealToShoppingItems,
  recipeToShoppingItems,
  scaleQty,
  shoppingListText,
} from "./shopping";
export type { ShoppingItem } from "./shopping";
