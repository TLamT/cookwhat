import type { Recipe } from "@/data/recipes";
import { mealToShoppingItems, recipeToShoppingItems } from "@/lib/shopping";
import type { Meal, ShoppingItem } from "@/lib/meal";
import { useLocalStorage } from "@/lib/useLocalStorage";
import React, { createContext, useCallback, useContext, useState } from "react";
import { toast } from "sonner";
import { useLanguage } from "./LanguageContext";

interface RecipeDialogState {
  recipe: Recipe;
  servings: number;
}

export type ShoppingSource =
  | { kind: "meal"; servings: number }
  | { kind: "recipe"; recipe: Recipe; servings: number }
  | null;

interface AppStateValue {
  favorites: string[];
  isFavorite: (id: string) => boolean;
  toggleFavorite: (recipe: Recipe) => void;
  shopping: ShoppingItem[];
  shoppingSource: ShoppingSource;
  addMealToShopping: (meal: Meal, servings: number) => void;
  addRecipeToShopping: (recipe: Recipe, servings: number) => void;
  toggleShoppingItem: (id: string) => void;
  setAllShoppingChecked: (checked: boolean) => void;
  clearShopping: () => void;
  shoppingOpen: boolean;
  openShopping: () => void;
  closeShopping: () => void;
  recipeDialog: RecipeDialogState | null;
  openRecipe: (recipe: Recipe, servings?: number) => void;
  closeRecipe: () => void;
}

const AppStateContext = createContext<AppStateValue | undefined>(undefined);

export function AppStateProvider({ children }: { children: React.ReactNode }) {
  const { t } = useLanguage();
  const [favorites, setFavorites] = useLocalStorage<string[]>(
    "cookwhat.favorites",
    []
  );
  const [shopping, setShopping] = useLocalStorage<ShoppingItem[]>(
    "cookwhat.shopping",
    []
  );
  const [shoppingSource, setShoppingSource] = useState<ShoppingSource>(null);
  const [shoppingOpen, setShoppingOpen] = useState(false);
  const [recipeDialog, setRecipeDialog] = useState<RecipeDialogState | null>(
    null
  );

  const isFavorite = useCallback(
    (id: string) => favorites.includes(id),
    [favorites]
  );

  const toggleFavorite = useCallback(
    (recipe: Recipe) => {
      setFavorites((current) =>
        current.includes(recipe.id)
          ? current.filter((id) => id !== recipe.id)
          : [...current, recipe.id]
      );
    },
    [setFavorites]
  );

  const addMealToShopping = useCallback(
    (meal: Meal, servings: number) => {
      const hadItems = shopping.length > 0;
      setShopping((current) => mealToShoppingItems(meal, servings, current));
      setShoppingSource({ kind: "meal", servings });
      toast.success(
        hadItems ? t.shopping.addedExisting : t.shopping.added
      );
      setShoppingOpen(true);
    },
    [setShopping, shopping.length, t.shopping.added, t.shopping.addedExisting]
  );

  const addRecipeToShopping = useCallback(
    (recipe: Recipe, servings: number) => {
      const hadItems = shopping.length > 0;
      setShopping((current) => recipeToShoppingItems(recipe, servings, current));
      setShoppingSource({ kind: "recipe", recipe, servings });
      toast.success(
        hadItems ? t.shopping.addedExisting : t.shopping.added
      );
    },
    [setShopping, shopping.length, t.shopping.added, t.shopping.addedExisting]
  );

  const toggleShoppingItem = useCallback(
    (id: string) => {
      setShopping((current) =>
        current.map((item) =>
          item.id === id ? { ...item, checked: !item.checked } : item
        )
      );
    },
    [setShopping]
  );

  const setAllShoppingChecked = useCallback(
    (checked: boolean) => {
      setShopping((current) => current.map((item) => ({ ...item, checked })));
    },
    [setShopping]
  );

  const clearShopping = useCallback(() => {
    setShopping([]);
    setShoppingSource(null);
    toast.success(t.shopping.cleared);
  }, [setShopping, t.shopping.cleared]);

  const openRecipe = useCallback((recipe: Recipe, servings = 2) => {
    setRecipeDialog({ recipe, servings });
  }, []);

  const closeRecipe = useCallback(() => setRecipeDialog(null), []);
  const openShopping = useCallback(() => setShoppingOpen(true), []);
  const closeShopping = useCallback(() => setShoppingOpen(false), []);

  return (
    <AppStateContext.Provider
      value={{
        favorites,
        isFavorite,
        toggleFavorite,
        shopping,
        shoppingSource,
        addMealToShopping,
        addRecipeToShopping,
        toggleShoppingItem,
        setAllShoppingChecked,
        clearShopping,
        shoppingOpen,
        openShopping,
        closeShopping,
        recipeDialog,
        openRecipe,
        closeRecipe,
      }}
    >
      {children}
    </AppStateContext.Provider>
  );
}

export function useAppState(): AppStateValue {
  const context = useContext(AppStateContext);
  if (!context) {
    throw new Error("useAppState must be used within AppStateProvider");
  }
  return context;
}
