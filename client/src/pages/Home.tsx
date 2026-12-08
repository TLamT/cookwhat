import MealGenerator from "@/components/MealGenerator";
import MealResult from "@/components/MealResult";
import RecipeCard from "@/components/RecipeCard";
import { useLanguage } from "@/contexts/LanguageContext";
import {
  MAIN_RECIPES,
  RECIPE_MAP,
  SIDE_RECIPES,
  SOUP_RECIPES,
  type CourseKey,
} from "@/data/recipes";
import {
  availableSpicePreferences,
  availableProteinPreferences,
  cheapestMealCost,
  DEFAULT_MEAL_PREFERENCES,
  generateMeal,
  isSideLocked,
  mealCost,
  mealMatchesPreferences,
  mealSides,
  type LockedMap,
  type Meal,
  type MealPreferences,
} from "@/lib/meal";
import { cn } from "@/lib/utils";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { Link } from "wouter";

const HERO_IMAGE = "/images/hero.webp";

const FEATURED_IDS = [
  "black-bean-ribs",
  "steamed-sea-bass",
  "tomato-egg",
  "garlic-choy-sum",
  "curry-potato-wings",
  "winter-melon-soup",
];

const INITIAL_MEAL: Meal = {
  main: MAIN_RECIPES[0],
  side: SIDE_RECIPES[0],
  soup: SOUP_RECIPES[0],
};

const NO_LOCKS: LockedMap = {
  main: false,
  side: false,
  soup: false,
  dessert: false,
  sideIds: [],
};

export default function Home() {
  const { lang, t } = useLanguage();
  const [servings, setServings] = useState(2);
  const [budget, setBudget] = useState(120);
  const [preferredDishCount, setPreferredDishCount] = useState<number | null>(null);
  const previousBudget = useRef(budget);
  const previousServings = useRef(servings);
  const previousDishCount = useRef(preferredDishCount);
  const [includeSoup, setIncludeSoup] = useState(true);
  const [includeDessert, setIncludeDessert] = useState(false);
  const [preferences, setPreferences] = useState<MealPreferences>(
    DEFAULT_MEAL_PREFERENCES
  );
  const [locked, setLocked] = useState<LockedMap>(NO_LOCKS);
  const [meal, setMeal] = useState<Meal>(
    () =>
      generateMeal({
        servings: 2,
        budget: 120,
        locked: NO_LOCKS,
        current: INITIAL_MEAL,
        includeSoup: true,
        includeDessert: false,
        preferences: DEFAULT_MEAL_PREFERENCES,
      }).meal
  );

  const minCost = cheapestMealCost(
    servings,
    locked,
    meal,
    includeSoup,
    includeDessert,
    preferences,
    preferredDishCount
  );

  // Recompose unlocked dishes when the budget changes, even when the old meal
  // still fits, so the new amount can be used. Other changes only recompose
  // when the current meal no longer satisfies the selections.
  useEffect(() => {
    const budgetChanged = previousBudget.current !== budget;
    previousBudget.current = budget;
    const servingsChanged = previousServings.current !== servings;
    previousServings.current = servings;
    const dishCountChanged = previousDishCount.current !== preferredDishCount;
    previousDishCount.current = preferredDishCount;
    setMeal((currentMeal) => {
      const courseSelectionMatches =
        Boolean(currentMeal.soup) === includeSoup &&
        Boolean(currentMeal.dessert) === includeDessert;
      const preferencesMatch = mealMatchesPreferences(
        currentMeal,
        preferences,
        includeSoup,
        includeDessert
      );
      if (
        !budgetChanged &&
        !servingsChanged &&
        !dishCountChanged &&
        courseSelectionMatches &&
        preferencesMatch &&
        mealCost(currentMeal, servings) <= budget
      ) {
        return currentMeal;
      }
      const activeLocks: LockedMap = {
        ...locked,
        soup: includeSoup && locked.soup,
        dessert: includeDessert && locked.dessert,
      };
      return generateMeal({
        servings,
        budget,
        locked: activeLocks,
        current: currentMeal,
        includeSoup,
        includeDessert,
        preferences,
        preferredDishCount,
      }).meal;
    });
  }, [servings, budget, includeSoup, includeDessert, locked, preferences, preferredDishCount]);

  const handleGenerate = () => {
    const everyDishLocked =
      locked.main &&
      mealSides(meal).every((side) => isSideLocked(locked, side)) &&
      (!includeSoup || locked.soup) &&
      (!includeDessert || locked.dessert);
    if (everyDishLocked) {
      toast.info(t.meal.allLocked);
      return;
    }
    const result = generateMeal({
      servings,
      budget,
      locked,
      current: meal,
      includeSoup,
      includeDessert,
      preferences,
      preferredDishCount,
    });
    setMeal(result.meal);
    toast.success(t.meal.rerolled);
    window.setTimeout(() => {
      const section = document.getElementById("tonight");
      if (section) {
        const offset = window.innerWidth < 768 ? 124 : 88;
        const top =
          section.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: "smooth" });
      }
    }, 60);
  };

  const toggleLock = (course: CourseKey, recipeId?: string) => {
    if (course === "side" && recipeId) {
      setLocked((current) => {
        const sideIds = current.sideIds ?? [];
        return {
          ...current,
          sideIds: sideIds.includes(recipeId)
            ? sideIds.filter((id) => id !== recipeId)
            : [...sideIds, recipeId],
        };
      });
      return;
    }
    setLocked((current) => ({ ...current, [course]: !current[course] }));
  };

  const handleSoupChange = (included: boolean) => {
    setIncludeSoup(included);
    if (!included) setLocked((current) => ({ ...current, soup: false }));
  };

  const handleDessertChange = (included: boolean) => {
    setIncludeDessert(included);
    if (!included) setLocked((current) => ({ ...current, dessert: false }));
  };

  const handlePreferencesChange = (next: MealPreferences) => {
    const availableProteins = availableProteinPreferences(next);
    const proteins = next.proteins.filter((protein) =>
      availableProteins.includes(protein)
    );
    const selectedSpice = next.spice ?? "all";
    const normalizedSpice =
      selectedSpice !== "all" &&
      !availableSpicePreferences(next).includes(selectedSpice)
        ? "all"
        : selectedSpice;
    const normalized = { ...next, proteins, spice: normalizedSpice };
    if (normalizedSpice !== selectedSpice) toast.info(t.generator.spiceUnavailable);
    setPreferences(normalized);
    setLocked(NO_LOCKS);
  };

  const featured = FEATURED_IDS.map((id) => RECIPE_MAP[id]).filter(Boolean);

  return (
    <>
      <section className="container-wide pt-10 pb-14 sm:pt-16 lg:pb-20">
        <div className="grid items-center gap-12 lg:grid-cols-[1.03fr_0.97fr] lg:gap-16">
          <div className="animate-rise">
            <p className="eyebrow flex items-center gap-3 text-muted-foreground">
              <span className="h-px w-8 bg-terracotta" />
              {t.hero.eyebrow}
            </p>
            <h1 className="mt-5 font-display text-[clamp(3.1rem,7.2vw,5.6rem)] leading-[1.02] tracking-[-0.025em] text-ink">
              {t.hero.titleTop}
              <br />
              <span
                className={cn(
                  "text-terracotta",
                  lang === "en" && "italic"
                )}
              >
                {t.hero.titleAccent}
              </span>
            </h1>
            <p className="mt-6 max-w-xl text-[15px] leading-relaxed text-muted-foreground">
              {t.hero.subtitle}
            </p>

            <div className="mt-8 max-w-xl">
              <MealGenerator
                servings={servings}
                budget={budget}
                minCost={minCost}
                includeSoup={includeSoup}
                includeDessert={includeDessert}
                preferences={preferences}
                preferredDishCount={preferredDishCount}
                onServingsChange={setServings}
                onBudgetChange={setBudget}
                onIncludeSoupChange={handleSoupChange}
                onIncludeDessertChange={handleDessertChange}
                onPreferencesChange={handlePreferencesChange}
                onPreferredDishCountChange={setPreferredDishCount}
                onGenerate={handleGenerate}
              />
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[520px] lg:mx-0">
            <div className="absolute -inset-3 rounded-[2.3rem] border border-border/70" />
            <figure className="hero-figure relative overflow-hidden rounded-[2rem] bg-oat">
              <img
                src={HERO_IMAGE}
                alt={
                  t.brand.name === "餐餐煮乜好"
                    ? "一桌家常粵式晚餐：清蒸魚、炒菜、番茄炒蛋與冬瓜湯"
                    : "A Cantonese home-cooked dinner table with steamed fish, greens, tomato egg and soup"
                }
                className="aspect-[4/5] w-full object-cover"
                loading="eager"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/35 via-transparent to-transparent" />
              <figcaption className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-4 rounded-[1.1rem] border border-white/30 bg-paper/95 p-4 backdrop-blur-sm">
                <div>
                  <p className="eyebrow text-muted-foreground/70">
                    {t.hero.imageBadge}
                  </p>
                  <p className="mt-1 font-display text-2xl leading-none text-ink">
                    {t.hero.imageCaption}
                  </p>
                </div>
                <p className="max-w-[9rem] text-right text-[10px] leading-relaxed text-muted-foreground">
                  {t.hero.imageSub}
                </p>
              </figcaption>
            </figure>

            <div
              className="seal seal-md absolute -top-5 -right-4 bg-paper text-forest shadow-[0_16px_30px_-18px_rgba(30,42,35,0.45)] sm:-right-6"
              aria-hidden="true"
            >
              <span>{t.brand.seal}</span>
            </div>

            <p className="absolute top-1/2 -right-9 hidden -translate-y-1/2 rotate-90 text-[9px] tracking-[0.3em] text-muted-foreground/60 uppercase xl:block">
              {t.hero.sideNote}
            </p>
          </div>
        </div>
      </section>

      <MealResult
        meal={meal}
        servings={servings}
        budget={budget}
        locked={locked}
        onToggleLock={toggleLock}
        onReroll={handleGenerate}
        onUnlockAll={() => setLocked(NO_LOCKS)}
      />

      <section className="container-wide mt-20 sm:mt-24">
        <div className="rounded-[2rem] border border-border bg-oat/55 p-6 sm:p-9 lg:p-11">
          <div className="grid gap-10 lg:grid-cols-[0.75fr_1.6fr] lg:gap-16">
            <div>
              <p className="eyebrow text-muted-foreground/70">
                {t.how.eyebrow}
              </p>
              <h2 className="mt-3 max-w-xs font-display text-4xl leading-[1.05] text-ink sm:text-5xl">
                {t.how.title}
              </h2>
            </div>
            <div className="grid gap-8 sm:grid-cols-3 sm:gap-5">
              {[
                { number: "01", ...t.how.step1 },
                { number: "02", ...t.how.step2 },
                { number: "03", ...t.how.step3 },
              ].map((step, index) => (
                <div
                  key={step.number}
                  className={cn(
                    "relative",
                    index > 0 &&
                      "sm:border-l sm:border-border sm:pl-6"
                  )}
                >
                  <span className="font-display text-5xl leading-none text-terracotta/30">
                    {step.number}
                  </span>
                  <h3 className="mt-4 font-display text-xl text-ink">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-[13px] leading-relaxed text-muted-foreground">
                    {step.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mt-20 bg-ink py-16 text-paper sm:mt-24 sm:py-20">
        <div className="container-wide grid items-center gap-8 lg:grid-cols-[auto_1fr_0.7fr] lg:gap-14">
          <div
            className="seal seal-lg text-paper/80"
            aria-hidden="true"
          >
            <span>{t.brand.seal}</span>
          </div>
          <p className="max-w-2xl font-display text-3xl font-medium leading-[1.2] sm:text-[2.6rem]">
            {t.quote.line1}
            <br />
            <span
              className={cn("text-terracotta", lang === "en" && "italic")}
            >
              {t.quote.line2}
            </span>
          </p>
          <p className="max-w-xs text-sm leading-relaxed text-paper/50">
            {t.quote.note}
          </p>
        </div>
      </section>

      <section className="container-wide mt-20 sm:mt-24">
        <div className="flex flex-wrap items-end justify-between gap-5 border-b border-ink/10 pb-6">
          <div>
            <p className="eyebrow text-muted-foreground/70">
              {t.database.eyebrow}
            </p>
            <h2 className="mt-3 font-display text-4xl leading-none text-ink sm:text-5xl">
              {t.database.title}
            </h2>
          </div>
          <Link
            href="/recipes"
            className="group flex items-center gap-2 rounded-full border border-border bg-cream px-5 py-2.5 text-xs font-medium text-ink/75 transition-colors hover:border-forest/40 hover:text-forest"
          >
            {t.database.viewAll}
            <ArrowUpRight className="size-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>
        </div>

        <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((recipe) => (
            <RecipeCard key={recipe.id} recipe={recipe} />
          ))}
        </div>

        <div className="mt-8 flex justify-center">
          <Link
            href="/recipes"
            className="group flex items-center gap-2 text-sm font-medium text-forest"
          >
            {t.database.viewAll}
            <span className="flex size-7 items-center justify-center rounded-full border border-forest/20 transition-colors group-hover:bg-forest group-hover:text-paper">
              <ArrowRight className="size-3.5" />
            </span>
          </Link>
        </div>
      </section>
    </>
  );
}
