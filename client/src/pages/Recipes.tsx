import RecipeCard from "@/components/RecipeCard";
import { useLanguage } from "@/contexts/LanguageContext";
import {
  CATEGORIES,
  COUNTRIES,
  COUNTRY_MAP,
  isSpicyRecipe,
  RECIPES,
  type Category,
  type Country,
} from "@/data/recipes";
import { fill } from "@/lib/format";
import { cn } from "@/lib/utils";
import { Search, X } from "lucide-react";
import { useMemo, useState } from "react";

type Filter =
  | "all"
  | "western"
  | "international"
  | "premium"
  | "spicy"
  | "mild"
  | Category;

export default function Recipes() {
  const { t, lang } = useLanguage();
  const [filter, setFilter] = useState<Filter>("all");
  const [country, setCountry] = useState<Country | "all">("all");
  const [query, setQuery] = useState("");

  const counts = useMemo(() => {
    const map = new Map<Category, number>();
    RECIPES.forEach((recipe) => {
      map.set(recipe.category, (map.get(recipe.category) ?? 0) + 1);
    });
    return map;
  }, []);

  const filtered = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return RECIPES.filter((recipe) => {
      if (filter === "western" && recipe.cuisine !== "western") return false;
      if (filter === "international" && recipe.cuisine !== "international") return false;
      if (filter === "premium" && !recipe.premium) return false;
      if (filter === "spicy" && !isSpicyRecipe(recipe)) return false;
      if (filter === "mild" && isSpicyRecipe(recipe)) return false;
      if (country !== "all" && recipe.country !== country) return false;
      if (
        filter !== "all" &&
        filter !== "western" &&
        filter !== "international" &&
        filter !== "premium" &&
        filter !== "spicy" &&
        filter !== "mild" &&
        recipe.category !== filter
      ) return false;
      if (!normalized) return true;
      const haystack = [
        recipe.name.zh,
        recipe.name.en,
        recipe.description.zh,
        recipe.description.en,
        ...(recipe.country
          ? [
              COUNTRY_MAP[recipe.country].label.zh,
              COUNTRY_MAP[recipe.country].label.en,
            ]
          : []),
        ...recipe.ingredients.flatMap((item) => [item.name.zh, item.name.en]),
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(normalized);
    });
  }, [filter, country, query, lang]);

  const tabs: { key: Filter; label: string; color?: string; count: number }[] = [
    { key: "all", label: t.database.all, count: RECIPES.length },
    {
      key: "western",
      label: t.database.western,
      color: "#66766A",
      count: RECIPES.filter((recipe) => recipe.cuisine === "western").length,
    },
    {
      key: "international",
      label: t.database.international,
      color: "#A45D78",
      count: RECIPES.filter((recipe) => recipe.cuisine === "international").length,
    },
    {
      key: "premium",
      label: t.database.highBudget,
      color: "#B8892E",
      count: RECIPES.filter((recipe) => recipe.premium).length,
    },
    {
      key: "spicy",
      label: t.database.spicy,
      color: "#B85C45",
      count: RECIPES.filter(isSpicyRecipe).length,
    },
    {
      key: "mild",
      label: t.database.mild,
      color: "#5C7A4E",
      count: RECIPES.filter((recipe) => !isSpicyRecipe(recipe)).length,
    },
    ...CATEGORIES.map((category) => ({
      key: category.key as Filter,
      label: category.label[lang],
      color: category.color,
      count: counts.get(category.key) ?? 0,
    })),
  ];

  return (
    <section className="container-wide pt-12 pb-4 sm:pt-16">
      <div className="max-w-2xl">
        <p className="eyebrow flex items-center gap-3 text-muted-foreground/70">
          <span className="h-px w-8 bg-terracotta" />
          {t.database.eyebrow}
        </p>
        <h1 className="mt-5 font-display text-5xl leading-[1.02] tracking-[-0.02em] text-ink sm:text-6xl">
          {t.database.title}
        </h1>
        <p className="mt-5 text-[15px] leading-relaxed text-muted-foreground">
          {t.database.subtitle}
        </p>
      </div>

      <div className="mt-10 flex flex-col gap-4 border-y border-ink/10 py-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap items-center gap-1.5">
          {tabs.map((tab) => {
            const active = filter === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                onClick={() => setFilter(tab.key)}
                style={
                  active && tab.color
                    ? { backgroundColor: tab.color, borderColor: tab.color }
                    : undefined
                }
                className={cn(
                  "flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-medium transition-all",
                  active
                    ? "border-forest bg-forest text-paper"
                    : "border-border bg-cream text-muted-foreground hover:border-forest/30 hover:text-ink"
                )}
                aria-pressed={active}
              >
                {tab.color && !active && (
                  <span
                    className="size-1.5 rounded-full"
                    style={{ backgroundColor: tab.color }}
                  />
                )}
                {tab.label}
                <span
                  className={cn(
                    "tabular-nums",
                    active ? "text-paper/60" : "text-muted-foreground/50"
                  )}
                >
                  {tab.count}
                </span>
              </button>
            );
          })}
        </div>

        <div className="flex w-full flex-col gap-3 sm:flex-row lg:w-auto">
          <label className="flex items-center gap-2 text-xs text-muted-foreground">
            <span>{t.database.countryFilter}</span>
            <select
              value={country}
              onChange={(event) =>
                setCountry(event.target.value as Country | "all")
              }
              className="h-11 min-w-36 rounded-full border border-border bg-cream px-4 text-ink outline-none focus:border-forest/40 focus:ring-2 focus:ring-forest/10"
            >
              <option value="all">{t.database.allCountries}</option>
              {COUNTRIES.map((option) => (
                <option key={option.key} value={option.key}>
                  {option.label[lang]}
                </option>
              ))}
            </select>
          </label>
          <div className="relative w-full sm:min-w-64 lg:w-80">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted-foreground/60" />
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder={t.database.searchPlaceholder}
              className="h-11 w-full rounded-full border border-border bg-cream pr-10 pl-10 text-sm text-ink outline-none transition-colors placeholder:text-muted-foreground/50 focus:border-forest/40 focus:ring-2 focus:ring-forest/10 [&::-webkit-search-cancel-button]:hidden"
              aria-label={t.database.searchPlaceholder}
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                className="absolute top-1/2 right-3 flex size-6 -translate-y-1/2 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-oat hover:text-ink"
                aria-label={t.database.clearSearch}
              >
                <X className="size-3.5" />
              </button>
            )}
          </div>
        </div>
      </div>

      <p className="mt-5 text-xs text-muted-foreground">
        {fill(t.database.showing, { n: filtered.length })}
      </p>

      {filtered.length > 0 ? (
        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((recipe) => (
            <RecipeCard key={recipe.id} recipe={recipe} />
          ))}
        </div>
      ) : (
        <div className="mt-6 flex flex-col items-center justify-center rounded-[1.5rem] border border-dashed border-border bg-cream/60 px-6 py-20 text-center">
          <span className="flex size-16 items-center justify-center rounded-full bg-oat text-muted-foreground/60">
            <Search className="size-6" strokeWidth={1.4} />
          </span>
          <h2 className="mt-5 font-display text-2xl">{t.database.noResults}</h2>
          <p className="mt-2 max-w-sm text-sm text-muted-foreground">
            {t.database.noResultsHint}
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setFilter("all");
              setCountry("all");
            }}
            className="mt-6 rounded-full bg-forest px-5 py-2.5 text-xs font-medium text-paper transition-colors hover:bg-forest/90"
          >
            {t.database.clearSearch}
          </button>
        </div>
      )}
    </section>
  );
}
