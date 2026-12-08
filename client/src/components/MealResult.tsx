import { useAppState } from "@/contexts/AppState";
import { useLanguage } from "@/contexts/LanguageContext";
import {
  CATEGORY_MAP,
  type CourseKey,
  type Recipe,
} from "@/data/recipes";
import { fill } from "@/lib/format";
import {
  formatCost,
  isSideLocked,
  mealCost,
  mealSides,
  scaledCost,
  type LockedMap,
  type Meal,
} from "@/lib/meal";
import { cn } from "@/lib/utils";
import {
  ArrowUpRight,
  Clock,
  Lock,
  RefreshCw,
  ShoppingBasket,
  Unlock,
} from "lucide-react";
import type { CSSProperties } from "react";
import CategoryIcon from "./CategoryIcon";

interface MealResultProps {
  meal: Meal;
  servings: number;
  budget: number;
  locked: LockedMap;
  onToggleLock: (course: CourseKey, recipeId?: string) => void;
  onReroll: () => void;
  onUnlockAll: () => void;
}

function CourseCard({
  course,
  recipe,
  index,
  servings,
  locked,
  onToggleLock,
}: {
  course: CourseKey;
  recipe: Recipe;
  index: number;
  servings: number;
  locked: boolean;
  onToggleLock: () => void;
}) {
  const { lang, t } = useLanguage();
  const { openRecipe } = useAppState();
  const category = CATEGORY_MAP[recipe.category];
  const difficulty =
    recipe.difficulty === 1
      ? t.recipe.difficultyLevels.easy
      : recipe.difficulty === 2
        ? t.recipe.difficultyLevels.medium
        : t.recipe.difficultyLevels.hard;
  const secondary = lang === "zh" ? recipe.name.en : recipe.name.zh;
  const cost = scaledCost(recipe, servings);

  const style = {
    "--cat": category.color,
    "--cat-soft": category.soft,
  } as CSSProperties;

  return (
    <article
      className={cn(
        "meal-card group relative flex h-full flex-col rounded-[1.4rem] border bg-cream p-5 transition-all duration-300 sm:p-6",
        locked
          ? "border-forest/50 shadow-[0_0_0_1px_rgba(46,75,60,0.18)]"
          : "border-border hover:-translate-y-1 hover:shadow-[0_22px_45px_-30px_rgba(30,42,35,0.45)]"
      )}
      style={style}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-baseline gap-2.5">
          <span className="font-display text-sm text-muted-foreground/60">
            {String(index + 1).padStart(2, "0")}
          </span>
          <span className="text-xs font-semibold tracking-[0.14em] text-[var(--cat)] uppercase">
            {t.meal.course[course]}
          </span>
        </div>
        <button
          type="button"
          onClick={onToggleLock}
          className={cn(
            "flex h-8 items-center gap-1.5 rounded-full border px-2.5 text-[10px] font-medium transition-all",
            locked
              ? "border-forest/30 bg-forest text-paper"
              : "border-border bg-transparent text-muted-foreground hover:border-forest/30 hover:text-forest"
          )}
          aria-pressed={locked}
          aria-label={locked ? t.meal.unlock : t.meal.lock}
        >
          {locked ? (
            <Lock className="size-3" strokeWidth={2} />
          ) : (
            <Unlock className="size-3" strokeWidth={1.8} />
          )}
          {locked ? t.meal.locked : ""}
        </button>
      </div>

      <div className="mt-5 flex items-start justify-between gap-4">
        <div className="min-w-0">
          <h3 className="font-display text-[1.75rem] leading-[1.12] text-ink">
            {recipe.name[lang]}
          </h3>
          <p
            className={cn(
              "mt-1 font-display text-sm text-muted-foreground/70",
              lang === "zh" && "italic"
            )}
          >
            {secondary}
          </p>
        </div>
        <span className="flex size-12 shrink-0 items-center justify-center rounded-full border border-[var(--cat)]/20 bg-[var(--cat-soft)] text-[var(--cat)]">
          <CategoryIcon category={recipe.category} className="size-5" />
        </span>
      </div>

      <p className="mt-4 line-clamp-2 flex-1 text-[13px] leading-relaxed text-muted-foreground">
        {recipe.description[lang]}
      </p>

      <div className="mt-5 flex items-center justify-between border-t border-dashed border-border pt-4">
        <div className="flex items-center gap-2 text-[11px] text-muted-foreground">
          <span className="flex items-center gap-1">
            <Clock className="size-3.5" strokeWidth={1.6} />
            {fill(t.recipe.minutes, { n: recipe.time })}
          </span>
          <span className="text-border">·</span>
          <span>{difficulty}</span>
        </div>
        <span className="text-sm font-semibold tabular-nums text-ink">
          {formatCost(cost)}
        </span>
      </div>

      <button
        type="button"
        onClick={() => openRecipe(recipe, servings)}
        className="mt-4 flex h-10 w-full items-center justify-between rounded-full border border-border bg-paper px-4 text-xs font-medium text-ink/75 transition-colors hover:border-forest/40 hover:bg-forest hover:text-paper"
      >
        {t.meal.viewRecipe}
        <ArrowUpRight className="size-3.5" />
      </button>
    </article>
  );
}

export default function MealResult({
  meal,
  servings,
  budget,
  locked,
  onToggleLock,
  onReroll,
  onUnlockAll,
}: MealResultProps) {
  const { lang, t } = useLanguage();
  const { addMealToShopping } = useAppState();

  const courseCards: { course: CourseKey; recipe: Recipe }[] = [
    { course: "main", recipe: meal.main },
    ...mealSides(meal).map((recipe) => ({ course: "side" as const, recipe })),
    ...(meal.soup ? [{ course: "soup" as const, recipe: meal.soup }] : []),
    ...(meal.dessert ? [{ course: "dessert" as const, recipe: meal.dessert }] : []),
  ];
  const total = mealCost(meal, servings);
  const perPerson = total / servings;
  const withinBudget = total <= budget;
  const usedPct = budget > 0 ? Math.round((total / budget) * 100) : 0;
  const barPct = Math.min(100, usedPct);
  const cardIsLocked = (course: CourseKey, recipe: Recipe) =>
    course === "side" ? isSideLocked(locked, recipe) : locked[course];
  const anyLocked = courseCards.some(({ course, recipe }) =>
    cardIsLocked(course, recipe)
  );
  const allLocked = courseCards.every(({ course, recipe }) =>
    cardIsLocked(course, recipe)
  );

  const dateLabel = new Intl.DateTimeFormat(
    lang === "zh" ? "zh-HK" : "en-GB",
    { weekday: "long", day: "numeric", month: "long" }
  ).format(new Date());

  return (
    <section id="tonight" className="scroll-mt-32 md:scroll-mt-24">
      <div className="container-wide">
        <div className="flex flex-wrap items-end justify-between gap-5 border-b border-ink/10 pb-6">
          <div>
            <p className="eyebrow flex items-center gap-2 text-muted-foreground/70">
              <span className="inline-block size-1.5 rounded-full bg-terracotta" />
              {t.meal.eyebrow}
            </p>
            <h2 className="mt-3 font-display text-4xl leading-none text-ink sm:text-5xl">
              {t.meal.title}
            </h2>
            <p className="mt-3 text-sm text-muted-foreground">
              {dateLabel} · {fill(t.meal.servingsFor, { n: servings })}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {anyLocked && (
              <button
                type="button"
                onClick={onUnlockAll}
                className="flex h-10 items-center gap-1.5 rounded-full border border-border bg-cream px-4 text-xs font-medium text-muted-foreground transition-colors hover:text-ink"
              >
                <Unlock className="size-3.5" />
                {t.meal.unlockAll}
              </button>
            )}
            <button
              type="button"
              onClick={onReroll}
              className="group flex h-10 items-center gap-2 rounded-full bg-ink px-5 text-xs font-medium text-paper transition-colors hover:bg-forest"
            >
              <RefreshCw className="size-3.5 transition-transform duration-500 group-hover:rotate-180" />
              {t.meal.regenerate}
            </button>
          </div>
        </div>

        {allLocked && (
          <p className="mt-4 rounded-xl border border-dashed border-border bg-oat/50 px-4 py-2.5 text-xs text-muted-foreground">
            {t.meal.allLocked}
          </p>
        )}

        <div
          className={cn(
            "mt-7 grid gap-4",
            courseCards.length === 2
              ? "md:grid-cols-2"
              : courseCards.length === 3
                ? "md:grid-cols-3"
                : "md:grid-cols-2 xl:grid-cols-4"
          )}
        >
          {courseCards.map(({ course, recipe }, index) => {
            return (
              <div
                key={`${course}-${recipe.id}-${servings}`}
                className="h-full animate-card-in"
                style={{ animationDelay: `${index * 70}ms` }}
              >
                <CourseCard
                  course={course}
                  recipe={recipe}
                  index={index}
                  servings={servings}
                  locked={cardIsLocked(course, recipe)}
                  onToggleLock={() => onToggleLock(course, recipe.id)}
                />
              </div>
            );
          })}
        </div>

        <div className="mt-5 overflow-hidden rounded-[1.4rem] bg-forest text-paper">
          <div className="grid items-center gap-6 p-6 sm:p-7 lg:grid-cols-[0.85fr_1.15fr_auto]">
            <div>
              <p className="text-[10px] font-semibold tracking-[0.16em] text-paper/45 uppercase">
                {t.meal.totalLabel}
              </p>
              <p className="mt-1.5 font-display text-4xl font-medium leading-none">
                {formatCost(total)}
              </p>
              <p className="mt-2 text-[11px] text-paper/50">
                {t.meal.perPersonLabel} {formatCost(perPerson)} ·{" "}
                {fill(t.meal.costNote, { n: servings })}
              </p>
            </div>

            <div>
              <div className="flex items-center justify-between text-[11px] text-paper/65">
                <span>
                  {t.meal.budgetLabel} {formatCost(budget)}
                </span>
                <span
                  className={cn(
                    "font-medium",
                    withinBudget ? "text-sage" : "text-[#F0A58B]"
                  )}
                >
                  {fill(t.meal.budgetUsed, { pct: usedPct })}
                </span>
              </div>
              <div className="mt-2 h-2 overflow-hidden rounded-full bg-paper/15">
                <div
                  className={cn(
                    "h-full rounded-full transition-[width] duration-500",
                    withinBudget ? "bg-sage" : "bg-[#D77B5A]"
                  )}
                  style={{ width: `${barPct}%` }}
                />
              </div>
              <p className="mt-2 text-[11px] text-paper/55">
                {withinBudget
                  ? fill(t.meal.remaining, {
                      amount: formatCost(Math.max(0, budget - total)),
                    })
                  : fill(t.meal.overBudget, {
                      amount: formatCost(total - budget),
                    })}
                {!withinBudget && (
                  <span className="mt-1 block text-[10px] text-paper/40">
                    {allLocked
                      ? t.meal.overBudgetLockedHint
                      : t.meal.overBudgetHint}
                  </span>
                )}
              </p>
            </div>

            <button
              type="button"
              onClick={() => addMealToShopping(meal, servings)}
              className="flex h-12 items-center justify-center gap-2 rounded-full bg-paper px-6 text-sm font-medium text-forest transition-all hover:bg-white active:scale-[0.99]"
            >
              <ShoppingBasket className="size-4" />
              {t.meal.shoppingCta}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
