import {
  MAIN_RECIPES,
  SIDE_RECIPES,
  SOUP_RECIPES,
  DESSERT_RECIPES,
  type Cuisine,
  type CourseKey,
  type Ingredient,
  type LocalizedText,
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

export interface ShoppingItem {
  id: string;
  name: LocalizedText;
  qty: number;
  unit: LocalizedText;
  checked: boolean;
  kind: "ingredient" | "seasoning";
}

const WEIGHT_UNITS = new Set(["克", "毫升"]);

export function scaleQty(
  qty: number,
  baseServings: number,
  servings: number,
  unitZh: string
): number {
  const raw = (qty * servings) / baseServings;
  if (WEIGHT_UNITS.has(unitZh)) {
    return Math.max(5, Math.round(raw / 5) * 5);
  }
  if (unitZh === "湯匙" || unitZh === "茶匙") {
    return Math.max(0.25, Math.round(raw * 4) / 4);
  }
  return Math.max(0.5, Math.round(raw * 2) / 2);
}

export function scaledCost(recipe: Recipe, servings: number): number {
  return Math.round((recipe.cost * servings) / recipe.baseServings);
}

export function mealCost(meal: Meal, servings: number): number {
  return [meal.main, meal.side, meal.soup, meal.dessert]
    .filter((recipe): recipe is Recipe => recipe !== undefined)
    .reduce((total, recipe) => total + scaledCost(recipe, servings), 0);
}

export function formatQty(qty: number): string {
  if (Number.isInteger(qty)) return String(qty);
  return qty.toFixed(2).replace(/0+$/, "").replace(/\.$/, "");
}

export function formatCost(amount: number): string {
  return `HK$${Math.round(amount)}`;
}

const EN_SINGULAR_UNITS: Record<string, string> = {
  pcs: "pc",
  cloves: "clove",
  slices: "slice",
  stalks: "stalk",
  bunch: "bunch",
  pack: "pack",
  whole: "whole",
  g: "g",
  ml: "ml",
  tbsp: "tbsp",
  tsp: "tsp",
};

export function formatUnit(
  unit: LocalizedText,
  qty: number,
  lang: "zh" | "en"
): string {
  if (lang === "en" && qty === 1) {
    return EN_SINGULAR_UNITS[unit.en] ?? unit.en;
  }
  return unit[lang];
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

export interface MealPreferences {
  cuisine: CuisinePreference;
  proteins: ProteinPreference[];
}

export const DEFAULT_MEAL_PREFERENCES: MealPreferences = {
  cuisine: "all",
  proteins: [],
};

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
  return activeRecipes.every((recipe) => {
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
  const mains = byCuisine(MAIN_RECIPES).filter(
    (recipe) =>
      preferences.proteins.length === 0 ||
      (recipe.protein !== undefined &&
        recipe.protein !== "other" &&
        preferences.proteins.includes(recipe.protein))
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

function addItem(
  map: Map<string, ShoppingItem>,
  ingredient: Ingredient,
  baseServings: number,
  servings: number,
  kind: ShoppingItem["kind"]
) {
  const qty = scaleQty(
    ingredient.qty,
    baseServings,
    servings,
    ingredient.unit.zh
  );
  const key = `${ingredient.name.zh}|${ingredient.unit.zh}|${kind}`;
  const existing = map.get(key);
  if (existing) {
    existing.qty = Math.round((existing.qty + qty) * 100) / 100;
    // A changed quantity needs buying again, even if it was checked off.
    existing.checked = false;
    return;
  }
  map.set(key, {
    id: key,
    name: ingredient.name,
    qty,
    unit: ingredient.unit,
    checked: false,
    kind,
  });
}

export function recipeToShoppingItems(
  recipe: Recipe,
  servings: number,
  existing: ShoppingItem[] = []
): ShoppingItem[] {
  const map = new Map(existing.map((item) => [item.id, { ...item }]));
  recipe.ingredients.forEach((ingredient) =>
    addItem(map, ingredient, recipe.baseServings, servings, "ingredient")
  );
  recipe.seasonings.forEach((ingredient) =>
    addItem(map, ingredient, recipe.baseServings, servings, "seasoning")
  );
  return Array.from(map.values());
}

export function mealToShoppingItems(
  meal: Meal,
  servings: number,
  existing: ShoppingItem[] = []
): ShoppingItem[] {
  let items = existing;
  (Object.keys(meal) as CourseKey[]).forEach((key) => {
    const recipe = meal[key];
    if (recipe) items = recipeToShoppingItems(recipe, servings, items);
  });
  return items;
}

export function shoppingListText(
  items: ShoppingItem[],
  lang: "zh" | "en",
  title: string
): string {
  const lines = items.map(
    (item) =>
      `- ${item.name[lang]} ${formatQty(item.qty)} ${formatUnit(item.unit, item.qty, lang)}`
  );
  return `${title}\n${lines.join("\n")}`;
}
