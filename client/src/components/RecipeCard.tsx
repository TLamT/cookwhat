import { useAppState } from "@/contexts/AppState";
import { useLanguage } from "@/contexts/LanguageContext";
import { CATEGORY_MAP, COUNTRY_MAP, type Recipe } from "@/data/recipes";
import { fill } from "@/lib/format";
import { cn } from "@/lib/utils";
import { Clock, Heart } from "lucide-react";
import type { CSSProperties } from "react";
import CategoryIcon from "./CategoryIcon";

export default function RecipeCard({ recipe }: { recipe: Recipe }) {
  const { lang, t } = useLanguage();
  const { isFavorite, toggleFavorite, openRecipe } = useAppState();
  const category = CATEGORY_MAP[recipe.category];
  const favorite = isFavorite(recipe.id);
  const secondaryName = lang === "zh" ? recipe.name.en : recipe.name.zh;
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
    <article
      className="recipe-card group relative flex h-full flex-col overflow-hidden rounded-[1.25rem] border border-border bg-cream p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--cat)]/40 hover:shadow-[0_18px_40px_-24px_rgba(30,42,35,0.35)]"
      style={style}
    >
      <button
        type="button"
        className="absolute inset-0 z-0 rounded-[1.25rem] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest focus-visible:ring-offset-2 focus-visible:ring-offset-paper"
        onClick={() => openRecipe(recipe)}
        aria-label={`${t.meal.viewRecipe}: ${recipe.name[lang]}`}
      />

      <div className="pointer-events-none relative z-10 flex items-start justify-between">
        <div className="flex flex-wrap gap-1.5">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--cat-soft)] px-2.5 py-1 text-[10px] font-semibold tracking-[0.12em] text-[var(--cat)] uppercase">
            <span className="size-1.5 rounded-full bg-[var(--cat)]" />
            {category.label[lang]}
          </span>
          {recipe.cuisine === "western" && (
            <span className="inline-flex items-center rounded-full bg-forest/8 px-2.5 py-1 text-[10px] font-semibold tracking-[0.08em] text-forest">
              {t.database.western}
            </span>
          )}
          {recipe.cuisine === "international" && (
            <span className="inline-flex items-center rounded-full bg-terracotta/10 px-2.5 py-1 text-[10px] font-semibold text-terracotta">
              {t.database.international}
            </span>
          )}
          {recipe.country && (
            <span className="inline-flex items-center rounded-full bg-oat px-2.5 py-1 text-[10px] font-medium text-ink/70">
              {COUNTRY_MAP[recipe.country].label[lang]}
            </span>
          )}
          {recipe.premium && (
            <span className="inline-flex items-center rounded-full bg-[#F4EAD3] px-2.5 py-1 text-[10px] font-semibold text-[#8A6418]">
              {t.database.premiumBadge}
            </span>
          )}
        </div>
        <button
          type="button"
          onClick={(event) => {
            event.stopPropagation();
            toggleFavorite(recipe);
          }}
          className={cn(
            "pointer-events-auto -mt-1 -mr-1 flex size-9 items-center justify-center rounded-full transition-all",
            favorite
              ? "bg-terracotta/10 text-terracotta"
              : "text-muted-foreground/60 hover:bg-oat hover:text-terracotta"
          )}
          aria-label={favorite ? t.recipe.favorited : t.recipe.favorite}
          aria-pressed={favorite}
        >
          <Heart
            className={cn("size-[18px] transition-transform", favorite && "scale-110")}
            strokeWidth={1.7}
            fill={favorite ? "currentColor" : "none"}
          />
        </button>
      </div>

      <div className="pointer-events-none relative z-10 mt-7 flex-1">
        <h3 className="font-display text-[1.65rem] leading-tight text-ink">
          {recipe.name[lang]}
        </h3>
        <p
          className={cn(
            "mt-1 font-display text-sm text-muted-foreground/80",
            lang === "zh" && "italic"
          )}
        >
          {secondaryName}
        </p>
      </div>

      <div className="pointer-events-none relative z-10 mt-6 flex items-end justify-between border-t border-dashed border-border pt-4">
        <div className="space-y-1.5 text-[11px] text-muted-foreground">
          <p className="flex items-center gap-1.5">
            <Clock className="size-3.5" strokeWidth={1.6} />
            {fill(t.recipe.minutes, { n: recipe.time })}
            <span className="text-border">/</span>
            {difficulty}
          </p>
          <p className="font-medium text-ink/70">
            {t.recipe.estimated.replace("{cost}", String(Math.round(recipe.cost)))}
          </p>
        </div>
        <span className="flex size-11 items-center justify-center rounded-full border border-[var(--cat)]/20 bg-[var(--cat-soft)] text-[var(--cat)] transition-transform duration-300 group-hover:scale-105">
          <CategoryIcon category={recipe.category} className="size-5" />
        </span>
      </div>
    </article>
  );
}
