import type {
  Ingredient,
  LocalizedText,
  Recipe,
} from "@/data/recipes";

interface ShoppingMeal {
  main: Recipe;
  side?: Recipe;
  extraSides?: Recipe[];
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

export function formatQty(qty: number): string {
  if (Number.isInteger(qty)) return String(qty);
  return qty.toFixed(2).replace(/0+$/, "").replace(/\.$/, "");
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
  meal: ShoppingMeal,
  servings: number,
  existing: ShoppingItem[] = []
): ShoppingItem[] {
  let items = existing;
  const recipes = [
    meal.main,
    meal.side,
    ...(meal.extraSides ?? []),
    meal.soup,
    meal.dessert,
  ];
  recipes.forEach((recipe) => {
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
