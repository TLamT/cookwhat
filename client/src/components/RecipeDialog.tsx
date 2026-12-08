import { useAppState } from "@/contexts/AppState";
import { useLanguage } from "@/contexts/LanguageContext";
import { CATEGORY_MAP, type Ingredient, type Recipe } from "@/data/recipes";
import { fill } from "@/lib/format";
import {
  formatCost,
  formatQty,
  formatUnit,
  scaleQty,
  scaledCost,
} from "@/lib/meal";
import { cn } from "@/lib/utils";
import {
  Check,
  Clock,
  Heart,
  Minus,
  Plus,
  ShoppingBasket,
  Sparkles,
  X,
} from "lucide-react";
import { useState, type CSSProperties } from "react";
import CategoryIcon from "./CategoryIcon";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "./ui/dialog";

function IngredientLine({
  ingredient,
  baseServings,
  servings,
  lang,
}: {
  ingredient: Ingredient;
  baseServings: number;
  servings: number;
  lang: "zh" | "en";
}) {
  const qty = scaleQty(
    ingredient.qty,
    baseServings,
    servings,
    ingredient.unit.zh
  );
  return (
    <li className="flex items-baseline gap-2 py-[7px] text-sm">
      <span className="text-ink/85">{ingredient.name[lang]}</span>
      <span className="min-w-4 flex-1 border-b border-dotted border-border" />
      <span className="whitespace-nowrap font-medium tabular-nums text-ink/70">
        {formatQty(qty)} {formatUnit(ingredient.unit, qty, lang)}
      </span>
    </li>
  );
}

function RecipeDialogBody({ recipe, initialServings }: { recipe: Recipe; initialServings: number }) {
  const { lang, t } = useLanguage();
  const { isFavorite, toggleFavorite, addRecipeToShopping } = useAppState();
  const [servings, setServings] = useState(initialServings);
  const category = CATEGORY_MAP[recipe.category];
  const favorite = isFavorite(recipe.id);
  const difficulty =
    recipe.difficulty === 1
      ? t.recipe.difficultyLevels.easy
      : recipe.difficulty === 2
        ? t.recipe.difficultyLevels.medium
        : t.recipe.difficultyLevels.hard;

  const style = {
    "--cat": category.color,
    "--cat-soft": category.soft,
  } as CSSProperties;

  return (
    <>
      <div
        className="relative overflow-hidden px-6 pt-8 pb-7 sm:px-9"
        style={{ background: category.soft }}
      >
        <div className="pointer-events-none absolute -top-14 -right-12 size-48 rounded-full border border-[var(--cat)]/15" />
        <div className="pointer-events-none absolute -right-4 -bottom-20 size-32 rounded-full bg-[var(--cat)]/10" />

        <div className="relative flex items-start justify-between gap-4">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-cream/70 px-2.5 py-1 text-[10px] font-semibold tracking-[0.14em] text-[var(--cat)] uppercase">
            <CategoryIcon category={recipe.category} className="size-3" />
            {category.label[lang]}
          </span>
          <DialogClose
            className="flex size-9 items-center justify-center rounded-full bg-cream/70 text-ink/60 transition-colors hover:bg-cream hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest"
            aria-label={t.recipe.close}
          >
            <X className="size-4" />
          </DialogClose>
        </div>

        <DialogTitle className="relative mt-5 font-display text-3xl leading-tight text-ink sm:text-[2.6rem]">
          {recipe.name[lang]}
        </DialogTitle>
        <p
          className={cn(
            "relative mt-1 font-display text-base text-ink/50",
            lang === "zh" && "italic"
          )}
        >
          {lang === "zh" ? recipe.name.en : recipe.name.zh}
        </p>
        <DialogDescription className="relative mt-4 max-w-xl text-sm leading-relaxed text-ink/70">
          {recipe.description[lang]}
        </DialogDescription>
      </div>

      <div className="grid grid-cols-3 divide-x divide-border border-b border-border bg-cream">
        {[
          { label: t.recipe.time, value: fill(t.recipe.minutes, { n: recipe.time }) },
          { label: t.recipe.difficulty, value: difficulty },
          { label: t.recipe.cost, value: formatCost(scaledCost(recipe, servings)) },
        ].map((item) => (
          <div key={item.label} className="px-4 py-4 text-center sm:px-6">
            <p className="eyebrow text-balance text-[9px] leading-[1.15] tracking-[0.08em] text-muted-foreground/70 sm:text-[10px] sm:tracking-[0.16em]">
              {item.label}
            </p>
            <p className="mt-1.5 text-sm font-medium text-ink">{item.value}</p>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border bg-paper/60 px-6 py-3.5 sm:px-9">
        <p className="text-xs text-muted-foreground">
          {fill(t.recipe.scaleNote, { n: servings })}
        </p>
        <div className="flex items-center gap-2">
          <span className="text-xs font-medium text-muted-foreground">
            {t.recipe.servings}
          </span>
          <div className="flex items-center rounded-full border border-border bg-cream">
            <button
              type="button"
              onClick={() => setServings((value) => Math.max(1, value - 1))}
              className="flex size-8 items-center justify-center rounded-full text-ink/70 transition-colors hover:bg-oat disabled:opacity-30"
              disabled={servings <= 1}
              aria-label={t.generator.decreaseServings}
            >
              <Minus className="size-3.5" />
            </button>
            <span className="w-7 text-center text-sm font-semibold tabular-nums">
              {servings}
            </span>
            <button
              type="button"
              onClick={() => setServings((value) => Math.min(12, value + 1))}
              className="flex size-8 items-center justify-center rounded-full text-ink/70 transition-colors hover:bg-oat disabled:opacity-30"
              disabled={servings >= 12}
              aria-label={t.generator.increaseServings}
            >
              <Plus className="size-3.5" />
            </button>
          </div>
        </div>
      </div>

      <div className="grid gap-9 px-6 py-7 sm:px-9 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <section>
            <h3 className="flex items-baseline gap-2 border-b border-ink/15 pb-2 font-display text-xl">
              {t.recipe.ingredients}
              <span className="text-xs font-sans font-normal text-muted-foreground">
                {fill(t.meal.servingsFor, { n: servings })}
              </span>
            </h3>
            <ul className="mt-2">
              {recipe.ingredients.map((ingredient) => (
                <IngredientLine
                  key={`${ingredient.name.zh}-${ingredient.unit.zh}`}
                  ingredient={ingredient}
                  baseServings={recipe.baseServings}
                  servings={servings}
                  lang={lang}
                />
              ))}
            </ul>
          </section>

          <section className="mt-7">
            <h3 className="border-b border-ink/15 pb-2 font-display text-xl">
              {t.recipe.seasonings}
            </h3>
            <ul className="mt-2">
              {recipe.seasonings.map((ingredient) => (
                <IngredientLine
                  key={`${ingredient.name.zh}-${ingredient.unit.zh}`}
                  ingredient={ingredient}
                  baseServings={recipe.baseServings}
                  servings={servings}
                  lang={lang}
                />
              ))}
            </ul>
          </section>
        </div>

        <div>
          <h3 className="border-b border-ink/15 pb-2 font-display text-xl">
            {t.recipe.steps}
          </h3>
          <ol className="mt-4 space-y-4">
            {recipe.steps[lang].map((step, index) => (
              <li key={step} className="flex gap-3.5">
                <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-forest text-[11px] font-semibold text-paper">
                  {index + 1}
                </span>
                <p className="text-sm leading-relaxed text-ink/80">{step}</p>
              </li>
            ))}
          </ol>

          <div className="mt-7 rounded-xl border border-dashed border-terracotta/30 bg-terracotta/[0.045] p-4">
            <p className="flex items-center gap-1.5 text-[10px] font-semibold tracking-[0.14em] text-terracotta uppercase">
              <Sparkles className="size-3.5" />
              {t.recipe.tip}
            </p>
            <p className="mt-2 text-sm leading-relaxed text-ink/75">
              {recipe.tip[lang]}
            </p>
          </div>
        </div>
      </div>

      <div className="sticky bottom-0 z-10 flex flex-wrap items-center justify-between gap-3 border-t border-border bg-cream/95 px-6 py-4 backdrop-blur sm:px-9">
        <button
          type="button"
          onClick={() => toggleFavorite(recipe)}
          className={cn(
            "flex h-10 items-center gap-2 rounded-full border px-4 text-sm font-medium transition-colors",
            favorite
              ? "border-terracotta/30 bg-terracotta/10 text-terracotta"
              : "border-border text-ink/70 hover:border-terracotta/30 hover:text-terracotta"
          )}
          aria-pressed={favorite}
        >
          {favorite ? <Check className="size-4" /> : <Heart className="size-4" />}
          {favorite ? t.recipe.favorited : t.recipe.favorite}
        </button>

        <button
          type="button"
          onClick={() => addRecipeToShopping(recipe, servings)}
          className="flex h-10 flex-1 items-center justify-center gap-2 rounded-full bg-forest px-5 text-sm font-medium text-paper transition-colors hover:bg-forest/90 sm:flex-none"
        >
          <ShoppingBasket className="size-4" />
          <span className="sm:hidden">{t.recipe.addToShoppingShort}</span>
          <span className="hidden sm:inline">{t.recipe.addToShopping}</span>
        </button>
      </div>
    </>
  );
}

export default function RecipeDialog() {
  const { recipeDialog, closeRecipe } = useAppState();

  return (
    <Dialog
      open={recipeDialog !== null}
      onOpenChange={(open) => {
        if (!open) closeRecipe();
      }}
    >
      {recipeDialog && (
        <DialogContent
          showCloseButton={false}
          className="recipe-dialog max-h-[90vh] w-[calc(100vw-1.5rem)] max-w-3xl gap-0 overflow-y-auto rounded-[1.5rem] border-border bg-cream p-0 shadow-[0_30px_80px_-20px_rgba(30,42,35,0.45)] sm:max-h-[88vh] sm:max-w-3xl"
        >
          <RecipeDialogBody
            key={recipeDialog.recipe.id}
            recipe={recipeDialog.recipe}
            initialServings={recipeDialog.servings}
          />
        </DialogContent>
      )}
    </Dialog>
  );
}
