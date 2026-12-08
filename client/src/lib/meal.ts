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

export interface LockedMap extends Record<CourseKey, boolean> {
  /** Recipe IDs support independent locking for automatically added side dishes. */
  sideIds?: string[];
}

export interface Meal {
  main: Recipe;
  side?: Recipe;
  extraSides?: Recipe[];
  soup?: Recipe;
  dessert?: Recipe;
}

export function mealSides(meal: Meal): Recipe[] {
  const seen = new Set<string>();
  return [meal.side, ...(meal.extraSides ?? [])].filter((recipe): recipe is Recipe => {
    if (!recipe) return false;
    if (seen.has(recipe.id)) return false;
    seen.add(recipe.id);
    return true;
  });
}

export function isSideLocked(locked: LockedMap, recipe: Recipe): boolean {
  return locked.side || (locked.sideIds ?? []).includes(recipe.id);
}

export function maxSideDishesForServings(
  servings: number,
  availableSides = Number.POSITIVE_INFINITY
): number {
  if (availableSides <= 0) return 0;
  const peopleBasedLimit = Math.min(5, Math.max(1, Math.ceil(servings / 2) + 1));
  return Math.min(peopleBasedLimit, availableSides);
}

export function scaledCost(recipe: Recipe, servings: number): number {
  return Math.round((recipe.cost * servings) / recipe.baseServings);
}

export function mealCost(meal: Meal, servings: number): number {
  return [meal.main, ...mealSides(meal), meal.soup, meal.dessert]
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

const PROTEIN_PREFERENCES: ProteinPreference[] = [
  "pork",
  "beef",
  "chicken",
  "seafood",
  "lamb",
  "vegetable",
];

function recipeMatchesPreferences(
  recipe: Recipe,
  preferences: MealPreferences
): boolean {
  const matchesCuisine =
    preferences.cuisine === "all" || recipe.cuisine === preferences.cuisine;
  const matchesProtein =
    preferences.proteins.length === 0 ||
    (recipe.protein !== undefined &&
      recipe.protein !== "other" &&
      preferences.proteins.includes(recipe.protein as ProteinPreference));
  return matchesCuisine && matchesProtein;
}

function recipeMatchesSpice(recipe: Recipe, spice: SpicePreference): boolean {
  return spice === "all" || isSpicyRecipe(recipe) === (spice === "spicy");
}

export function availableSpicePreferences(
  preferences: MealPreferences
): SpicePreference[] {
  const mains = MAIN_RECIPES.filter((recipe) =>
    recipeMatchesPreferences(recipe, preferences)
  );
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
    ...mealSides(meal),
    ...(includeSoup && meal.soup ? [meal.soup] : []),
    ...(includeDessert && meal.dessert ? [meal.dessert] : []),
  ];
  const mainMatchesSpice = recipeMatchesSpice(
    meal.main,
    preferences.spice ?? "all"
  );
  return (
    mainMatchesSpice &&
    activeRecipes.every((recipe) => recipeMatchesPreferences(recipe, preferences))
  );
}

function coursePools(preferences: MealPreferences = DEFAULT_MEAL_PREFERENCES) {
  const byPreference = (pool: Recipe[]) =>
    pool.filter((recipe) => recipeMatchesPreferences(recipe, preferences));
  const spice = preferences.spice ?? "all";
  const mains = byPreference(MAIN_RECIPES).filter((recipe) =>
    recipeMatchesSpice(recipe, spice)
  );
  const sides = byPreference(SIDE_RECIPES);
  return {
    mains,
    sides,
    soups: byPreference(SOUP_RECIPES),
    desserts: byPreference(DESSERT_RECIPES),
  };
}

export function availableMainDishCount(
  preferences: MealPreferences = DEFAULT_MEAL_PREFERENCES
): number {
  return coursePools(preferences).mains.length;
}

export function availableProteinPreferences(
  preferences: MealPreferences = DEFAULT_MEAL_PREFERENCES
): ProteinPreference[] {
  return PROTEIN_PREFERENCES.filter((protein) =>
    MAIN_RECIPES.some(
      (recipe) =>
        (preferences.cuisine === "all" || recipe.cuisine === preferences.cuisine) &&
        recipe.protein === protein
    )
  );
}

export function availableSideDishCount(
  preferences: MealPreferences = DEFAULT_MEAL_PREFERENCES
): number {
  return coursePools(preferences).sides.length;
}

export function availableSoupDishCount(
  preferences: MealPreferences = DEFAULT_MEAL_PREFERENCES
): number {
  return coursePools(preferences).soups.length;
}

export function availableDessertDishCount(
  preferences: MealPreferences = DEFAULT_MEAL_PREFERENCES
): number {
  return coursePools(preferences).desserts.length;
}

export function maxDishesForMeal(
  preferences: MealPreferences,
  includeSoup: boolean,
  includeDessert: boolean
): number {
  const pools = coursePools(preferences);
  return (
    (pools.mains.length > 0 ? 1 : 0) +
    pools.sides.length +
    (includeSoup && pools.soups.length > 0 ? 1 : 0) +
    (includeDessert && pools.desserts.length > 0 ? 1 : 0)
  );
}

export function minDishesForMeal(
  preferences: MealPreferences,
  includeSoup: boolean,
  includeDessert: boolean
): number {
  const pools = coursePools(preferences);
  return (
    (pools.mains.length > 0 ? 1 : 0) +
    (includeSoup && pools.soups.length > 0 ? 1 : 0) +
    (includeDessert && pools.desserts.length > 0 ? 1 : 0)
  );
}

function lockedSideRecipes(
  current: Meal | undefined,
  locked: LockedMap | undefined,
  pool: Recipe[]
): Recipe[] {
  if (!current || !locked) return [];
  const lockedIds = new Set(locked.sideIds ?? []);
  const eligibleIds = new Set(pool.map((recipe) => recipe.id));
  const seen = new Set<string>();
  return mealSides(current).filter((recipe) => {
    if (!eligibleIds.has(recipe.id) || seen.has(recipe.id)) return false;
    const shouldLock = locked.side || lockedIds.has(recipe.id);
    if (shouldLock) seen.add(recipe.id);
    return shouldLock;
  });
}

function cheapestSides(
  pool: Recipe[],
  servings: number,
  sideCount: number,
  fixedSides: Recipe[]
): Recipe[] {
  const fixedIds = new Set(fixedSides.map((recipe) => recipe.id));
  const additional = pool
    .filter((recipe) => !fixedIds.has(recipe.id))
    .sort((a, b) => scaledCost(a, servings) - scaledCost(b, servings))
    .slice(0, Math.max(0, sideCount - fixedSides.length));
  return [...fixedSides, ...additional];
}

export function cheapestMealCost(
  servings: number,
  locked?: LockedMap,
  current?: Meal,
  includeSoup = true,
  includeDessert = false,
  preferences: MealPreferences = DEFAULT_MEAL_PREFERENCES,
  preferredDishCount: number | null = null
): number {
  const pools = coursePools(preferences);
  const cheapest = (list: Recipe[], key: Exclude<CourseKey, "side">) => {
    if (list.length === 0) return 0;
    const lockedRecipe = current?.[key];
    if (locked?.[key] && lockedRecipe && list.includes(lockedRecipe)) {
      return scaledCost(lockedRecipe, servings);
    }
    return Math.min(...list.map((recipe) => scaledCost(recipe, servings)));
  };
  const fixedSides = lockedSideRecipes(current, locked, pools.sides);
  const sideCountLimit = pools.sides.length;
  const fixedDishCount =
    1 +
    (includeSoup && pools.soups.length > 0 ? 1 : 0) +
    (includeDessert && pools.desserts.length > 0 ? 1 : 0);
  const requestedSides =
    preferredDishCount === null
      ? 1
      : Math.max(0, Math.floor(preferredDishCount) - fixedDishCount);
  const selectedSideCount = Math.min(sideCountLimit, requestedSides);
  const requiredSideCount = Math.max(fixedSides.length, selectedSideCount);
  const minimumSides = cheapestSides(
    pools.sides,
    servings,
    requiredSideCount,
    fixedSides
  );
  return (
    cheapest(pools.mains, "main") +
    minimumSides.reduce((total, recipe) => total + scaledCost(recipe, servings), 0) +
    (includeSoup ? cheapest(pools.soups, "soup") : 0) +
    (includeDessert ? cheapest(pools.desserts, "dessert") : 0)
  );
}

interface GenerateOptions {
  servings: number;
  budget: number;
  locked: LockedMap;
  current: Meal;
  includeSoup?: boolean;
  includeDessert?: boolean;
  preferences?: MealPreferences;
  preferredDishCount?: number | null;
}

export interface GeneratedMeal {
  meal: Meal;
  total: number;
  withinBudget: boolean;
}

interface SideState {
  recipes: Recipe[];
  ways: number;
}

interface SideChoiceTable {
  costs: number[];
  choices: Map<number, Recipe[]>;
}

function buildSideChoiceTables(
  pool: Recipe[],
  servings: number,
  maxSideCount: number,
  budget: number,
  fixedSides: Recipe[]
): SideChoiceTable[] {
  const fixedCost = fixedSides.reduce(
    (total, recipe) => total + scaledCost(recipe, servings),
    0
  );
  const maxAdditionalCount = Math.max(0, maxSideCount - fixedSides.length);
  const emptyTable = (): SideChoiceTable => ({
    costs: [],
    choices: new Map<number, Recipe[]>(),
  });
  if (fixedCost > budget) {
    return Array.from({ length: maxAdditionalCount + 1 }, emptyTable);
  }

  const remainingBudget = budget - fixedCost;
  const dp = Array.from(
    { length: maxAdditionalCount + 1 },
    () => new Map<number, SideState>()
  );
  dp[0].set(0, { recipes: [], ways: 1 });
  const fixedIds = new Set(fixedSides.map((recipe) => recipe.id));
  const uniquePool = Array.from(
    new Map(pool.map((recipe) => [recipe.id, recipe])).values()
  ).filter((recipe) => !fixedIds.has(recipe.id));

  for (const recipe of uniquePool) {
    const recipeCost = scaledCost(recipe, servings);
    for (let count = maxAdditionalCount - 1; count >= 0; count -= 1) {
      for (const [cost, state] of Array.from(dp[count].entries())) {
        const nextCost = cost + recipeCost;
        if (nextCost > remainingBudget) continue;
        const nextLayer = dp[count + 1];
        const existing = nextLayer.get(nextCost);
        const candidate = [...state.recipes, recipe];
        if (!existing) {
          nextLayer.set(nextCost, { recipes: candidate, ways: state.ways });
          continue;
        }
        const combinedWays = existing.ways + state.ways;
        if (Math.random() < state.ways / combinedWays) {
          existing.recipes = candidate;
        }
        existing.ways = combinedWays;
      }
    }
  }

  return dp.map((layer, additionalCount) => {
    const choices = new Map<number, Recipe[]>();
    for (const [cost, state] of layer) {
      choices.set(fixedCost + cost, [...fixedSides, ...state.recipes]);
    }
    const costs = Array.from(choices.keys()).sort((a, b) => a - b);
    return { costs, choices };
  });
}

function bestSideChoiceAtMost(
  table: SideChoiceTable,
  maxCost: number
): { cost: number; recipes: Recipe[] } | undefined {
  let low = 0;
  let high = table.costs.length - 1;
  let bestIndex = -1;
  while (low <= high) {
    const middle = Math.floor((low + high) / 2);
    if (table.costs[middle] <= maxCost) {
      bestIndex = middle;
      low = middle + 1;
    } else {
      high = middle - 1;
    }
  }
  if (bestIndex < 0) return undefined;
  const cost = table.costs[bestIndex];
  const recipes = table.choices.get(cost);
  return recipes ? { cost, recipes } : undefined;
}

function sameRecipeSet(a: Recipe[], b: Recipe[]): boolean {
  if (a.length !== b.length) return false;
  const ids = new Set(a.map((recipe) => recipe.id));
  return b.every((recipe) => ids.has(recipe.id));
}

function createMeal(
  main: Recipe,
  sides: Recipe[],
  soup?: Recipe,
  dessert?: Recipe
): Meal {
  return {
    main,
    ...(sides[0] ? { side: sides[0] } : {}),
    ...(sides.length > 1 ? { extraSides: sides.slice(1) } : {}),
    ...(soup ? { soup } : {}),
    ...(dessert ? { dessert } : {}),
  };
}

export function generateMeal(options: GenerateOptions): GeneratedMeal {
  const { servings, budget } = options;
  const includeSoup = options.includeSoup ?? true;
  const includeDessert = options.includeDessert ?? false;
  const preferences = options.preferences ?? DEFAULT_MEAL_PREFERENCES;
  const pools = coursePools(preferences);
  const mainOptions = options.locked.main && pools.mains.includes(options.current.main)
    ? [options.current.main]
    : pools.mains;
  const soupOptions = includeSoup && pools.soups.length > 0
    ? options.locked.soup && options.current.soup && pools.soups.includes(options.current.soup)
      ? [options.current.soup]
      : pools.soups
    : [undefined];
  const dessertOptions = includeDessert && pools.desserts.length > 0
    ? options.locked.dessert && options.current.dessert && pools.desserts.includes(options.current.dessert)
      ? [options.current.dessert]
      : pools.desserts
      : [undefined];

  if (pools.mains.length === 0) {
    throw new Error("No meal combinations available for the selected preferences.");
  }

  const fixedSides = lockedSideRecipes(options.current, options.locked, pools.sides);
  const servingLimit = maxSideDishesForServings(servings, pools.sides.length);
  const fixedDishCount =
    1 +
    (includeSoup && pools.soups.length > 0 ? 1 : 0) +
    (includeDessert && pools.desserts.length > 0 ? 1 : 0);
  const selectedSideCount =
    options.preferredDishCount == null
      ? servingLimit
      : Math.min(
          pools.sides.length,
          Math.max(0, Math.floor(options.preferredDishCount) - fixedDishCount)
        );
  const maxSideCount = options.locked.side && fixedSides.length > 0
    ? fixedSides.length
    : Math.max(selectedSideCount, fixedSides.length);
  const minSideCount = fixedSides.length;
  const sideTables = buildSideChoiceTables(
    pools.sides,
    servings,
    maxSideCount,
    budget,
    fixedSides
  );

  type Candidate = GeneratedMeal & { changed: number };
  const changedCount = (meal: Meal) => {
    const sideChanged = !sameRecipeSet(mealSides(meal), mealSides(options.current));
    return (
      (!options.locked.main && meal.main.id !== options.current.main.id ? 1 : 0) +
      (!options.locked.side && sideChanged ? 1 : 0) +
      (includeSoup && !options.locked.soup && meal.soup?.id !== options.current.soup?.id ? 1 : 0) +
      (includeDessert && !options.locked.dessert && meal.dessert?.id !== options.current.dessert?.id ? 1 : 0)
    );
  };
  const isBetterTie = (
    current: Candidate | undefined,
    candidate: Candidate,
    tieCount: number
  ) => {
    if (
      !current ||
      candidate.total > current.total ||
      (candidate.total === current.total && candidate.changed > current.changed)
    ) {
      return { selected: candidate, tieCount: 1 };
    }
    if (
      candidate.total === current.total &&
      candidate.changed === current.changed
    ) {
      const nextTieCount = tieCount + 1;
      return {
        selected: Math.random() < 1 / nextTieCount ? candidate : current,
        tieCount: nextTieCount,
      };
    }
    return { selected: current, tieCount };
  };

  for (let sideCount = maxSideCount; sideCount >= minSideCount; sideCount -= 1) {
    const table = sideTables[sideCount - fixedSides.length];
    if (!table || table.costs.length === 0) continue;
    let bestWithin: Candidate | undefined;
    let bestWithinTieCount = 0;

    for (const main of mainOptions) {
      const mainCost = scaledCost(main, servings);
      for (const soup of soupOptions) {
        const soupCost = soup ? scaledCost(soup, servings) : 0;
        for (const dessert of dessertOptions) {
          const dessertCost = dessert ? scaledCost(dessert, servings) : 0;
          const sideChoice = bestSideChoiceAtMost(
            table,
            budget - mainCost - soupCost - dessertCost
          );
          if (!sideChoice) continue;
          const meal = createMeal(main, sideChoice.recipes, soup, dessert);
          const candidate: Candidate = {
            meal,
            total: mainCost + soupCost + dessertCost + sideChoice.cost,
            withinBudget: true,
            changed: changedCount(meal),
          };
          const result = isBetterTie(bestWithin, candidate, bestWithinTieCount);
          bestWithin = result.selected;
          bestWithinTieCount = result.tieCount;
        }
      }
    }

    if (bestWithin) return bestWithin;
  }

  const fallbackSideCount = Math.max(pools.sides.length > 0 ? 1 : 0, fixedSides.length);
  const fallbackSides = cheapestSides(
    pools.sides,
    servings,
    fallbackSideCount,
    fixedSides
  );
  let cheapest: Candidate | undefined;
  for (const main of mainOptions) {
    for (const soup of soupOptions) {
      for (const dessert of dessertOptions) {
        const meal = createMeal(main, fallbackSides, soup, dessert);
        const total = mealCost(meal, servings);
        const candidate: Candidate = {
          meal,
          total,
          withinBudget: total <= budget,
          changed: changedCount(meal),
        };
        if (
          !cheapest ||
          total < cheapest.total ||
          (total === cheapest.total && candidate.changed > cheapest.changed)
        ) {
          cheapest = candidate;
        }
      }
    }
  }
  if (!cheapest) {
    throw new Error("No meal combinations available for the selected preferences.");
  }
  return { ...cheapest, withinBudget: cheapest.total <= budget };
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
