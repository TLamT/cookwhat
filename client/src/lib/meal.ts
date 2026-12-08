import {
  MAIN_RECIPES,
  SIDE_RECIPES,
  SOUP_RECIPES,
  type CourseKey,
  type Ingredient,
  type LocalizedText,
  type Recipe,
} from "@/data/recipes";

export type LockedMap = Record<CourseKey, boolean>;
export type Meal = Record<CourseKey, Recipe>;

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

export function cheapestMealCost(
  servings: number,
  locked?: LockedMap,
  current?: Meal
): number {
  const cheapest = (list: Recipe[], key: CourseKey) => {
    if (locked?.[key] && current) {
      return scaledCost(current[key], servings);
    }
    return Math.min(...list.map((recipe) => scaledCost(recipe, servings)));
  };
  return (
    cheapest(MAIN_RECIPES, "main") +
    cheapest(SIDE_RECIPES, "side") +
    cheapest(SOUP_RECIPES, "soup")
  );
}

interface GenerateOptions {
  servings: number;
  budget: number;
  locked: LockedMap;
  current: Meal;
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
  if (options.locked[key]) return [current];
  return pool;
}

export function generateMeal(options: GenerateOptions): GeneratedMeal {
  const { servings, budget } = options;
  const courseKeys: CourseKey[] = ["main", "side", "soup"];
  const mainOptions = optionsFor("main", MAIN_RECIPES, options);
  // Weight the side slot towards vegetables so most meals include a green dish;
  // egg dishes remain in rotation as an occasional quick side.
  const vegetableSides = SIDE_RECIPES.filter(
    (recipe) => recipe.category === "vegetable"
  );
  const eggSides = SIDE_RECIPES.filter((recipe) => recipe.category === "egg");
  const weightedSides = [...vegetableSides, ...vegetableSides, ...eggSides];
  const sideOptions = optionsFor("side", weightedSides, options);
  const soupOptions = optionsFor("soup", SOUP_RECIPES, options);

  const combos: Array<GeneratedMeal & { changed: number }> = [];
  for (const main of mainOptions) {
    for (const side of sideOptions) {
      for (const soup of soupOptions) {
        const meal = { main, side, soup };
        const total =
          scaledCost(main, servings) +
          scaledCost(side, servings) +
          scaledCost(soup, servings);
        const changed = courseKeys.reduce((count, key) => {
          if (options.locked[key]) return count;
          return count + (meal[key].id !== options.current[key].id ? 1 : 0);
        }, 0);
        combos.push({
          meal,
          total,
          withinBudget: total <= budget,
          changed,
        });
      }
    }
  }

  const within = combos.filter((combo) => combo.withinBudget);
  if (within.length > 0) {
    // Prefer changing as many unlocked dishes as possible, but keep the
    // current dish when that is the only way to stay within budget.
    const mostChanged = Math.max(...within.map((combo) => combo.changed));
    const candidates = within.filter((combo) => combo.changed === mostChanged);
    return candidates[Math.floor(Math.random() * candidates.length)];
  }

  const cheapest = combos.reduce((best, combo) =>
    combo.total < best.total ? combo : best
  );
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
    items = recipeToShoppingItems(meal[key], servings, items);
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
