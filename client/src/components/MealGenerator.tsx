import { useLanguage } from "@/contexts/LanguageContext";
import { fill } from "@/lib/format";
import {
  availableDessertDishCount,
  availableMainDishCount,
  availableProteinPreferences,
  availableSpicePreferences,
  availableSoupDishCount,
  formatCost,
  maxDishesForMeal,
  minDishesForMeal,
  type CuisinePreference,
  type MealPreferences,
  type ProteinPreference,
  type SpicePreference,
} from "@/lib/meal";
import { cn } from "@/lib/utils";
import { Switch } from "@/components/ui/switch";
import { ArrowRight, Info, Minus, Plus, Shuffle } from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";

interface MealGeneratorProps {
  servings: number;
  budget: number;
  minCost: number;
  includeSoup: boolean;
  includeDessert: boolean;
  preferences: MealPreferences;
  preferredDishCount: number | null;
  onServingsChange: (servings: number) => void;
  onBudgetChange: (budget: number) => void;
  onIncludeSoupChange: (included: boolean) => void;
  onIncludeDessertChange: (included: boolean) => void;
  onPreferencesChange: (preferences: MealPreferences) => void;
  onPreferredDishCountChange: (count: number | null) => void;
  onGenerate: () => void;
}

export default function MealGenerator({
  servings,
  budget,
  minCost,
  includeSoup,
  includeDessert,
  preferences,
  preferredDishCount,
  onServingsChange,
  onBudgetChange,
  onIncludeSoupChange,
  onIncludeDessertChange,
  onPreferencesChange,
  onPreferredDishCountChange,
  onGenerate,
}: MealGeneratorProps) {
  const { lang, t } = useLanguage();
  const [budgetText, setBudgetText] = useState(String(budget));
  const presetBase = Math.max(10, Math.ceil(minCost / 10) * 10);
  const presets = [
    presetBase,
    presetBase + 50,
    presetBase + 100,
    presetBase + 160,
  ];
  const proteinOptions: { value: ProteinPreference; label: string }[] = [
    { value: "pork", label: t.generator.proteinOptions.pork },
    { value: "beef", label: t.generator.proteinOptions.beef },
    { value: "chicken", label: t.generator.proteinOptions.chicken },
    { value: "seafood", label: t.generator.proteinOptions.seafood },
    { value: "lamb", label: t.generator.proteinOptions.lamb },
    { value: "vegetable", label: t.generator.proteinOptions.vegetable },
  ];
  const spiceOptions: { value: SpicePreference; label: string }[] = [
    { value: "all", label: t.generator.spiceOptions.all },
    { value: "spicy", label: t.generator.spiceOptions.spicy },
    { value: "mild", label: t.generator.spiceOptions.mild },
  ];
  const availableSpices = availableSpicePreferences(preferences);
  const selectedSpice = preferences.spice ?? "all";
  const hasMainOptions = availableMainDishCount(preferences) > 0;
  const hasSoupOptions = availableSoupDishCount(preferences) > 0;
  const hasDessertOptions = availableDessertDishCount(preferences) > 0;
  const soupIncluded = includeSoup && hasSoupOptions;
  const dessertIncluded = includeDessert && hasDessertOptions;
  const dishCountLimit = maxDishesForMeal(
    preferences,
    soupIncluded,
    dessertIncluded
  );
  const minDishCount = minDishesForMeal(
    preferences,
    soupIncluded,
    dessertIncluded
  );
  const availableProteins = availableProteinPreferences(preferences);

  useEffect(() => {
    setBudgetText(String(budget));
  }, [budget]);

  useEffect(() => {
    if (preferredDishCount !== null) {
      const normalized = Math.min(
        dishCountLimit,
        Math.max(minDishCount, preferredDishCount)
      );
      if (normalized !== preferredDishCount) {
        onPreferredDishCountChange(normalized);
      }
    }
    if (includeSoup && !hasSoupOptions) onIncludeSoupChange(false);
    if (includeDessert && !hasDessertOptions) onIncludeDessertChange(false);
  }, [
    dishCountLimit,
    minDishCount,
    preferredDishCount,
    onPreferredDishCountChange,
    includeSoup,
    hasSoupOptions,
    onIncludeSoupChange,
    includeDessert,
    hasDessertOptions,
    onIncludeDessertChange,
  ]);

  const commitBudget = (next: string) => {
    const parsed = Number(next);
    if (!Number.isFinite(parsed) || parsed < 10) {
      setBudgetText(String(budget));
      return;
    }
    const normalized = Math.min(5000, Math.round(parsed));
    setBudgetText(String(normalized));
    onBudgetChange(normalized);
  };

  const toggleProtein = (protein: ProteinPreference) => {
    const proteins = preferences.proteins.includes(protein)
      ? preferences.proteins.filter((selected) => selected !== protein)
      : [...preferences.proteins, protein];
    onPreferencesChange({ ...preferences, proteins });
  };

  const handleGenerate = () => {
    const parsed = Number(budgetText);
    if (!Number.isFinite(parsed) || parsed < 10) {
      toast.error(t.generator.invalidBudget);
      setBudgetText(String(budget));
      return;
    }
    onGenerate();
  };

  return (
    <div className="relative overflow-hidden rounded-[1.6rem] border border-border bg-cream p-5 shadow-[0_24px_60px_-42px_rgba(30,42,35,0.55)] sm:p-6">
      <div className="pointer-events-none absolute -top-10 -right-10 size-28 rounded-full border border-forest/10" />
      <div className="pointer-events-none absolute top-4 right-5 font-display text-[10px] tracking-[0.22em] text-muted-foreground/40 uppercase">
        No. 01
      </div>

      <div className="grid gap-5 sm:grid-cols-3">
        <div>
          <label className="field-label">{t.generator.servingsLabel}</label>
          <div className="mt-2 flex h-12 items-center justify-between rounded-xl border border-border bg-paper px-1.5">
            <button
              type="button"
              onClick={() => onServingsChange(Math.max(1, servings - 1))}
              disabled={servings <= 1}
              className="flex size-9 items-center justify-center rounded-full text-ink/70 transition-colors hover:bg-oat disabled:opacity-30"
              aria-label={t.generator.decreaseServings}
            >
              <Minus className="size-4" />
            </button>
            <span className="flex items-baseline gap-1">
              <span className="font-display text-2xl leading-none">{servings}</span>
              <span className="text-[11px] text-muted-foreground">
                {t.generator.peopleUnit}
              </span>
            </span>
            <button
              type="button"
              onClick={() => onServingsChange(Math.min(8, servings + 1))}
              disabled={servings >= 8}
              className="flex size-9 items-center justify-center rounded-full text-ink/70 transition-colors hover:bg-oat disabled:opacity-30"
              aria-label={t.generator.increaseServings}
            >
              <Plus className="size-4" />
            </button>
          </div>
          <p className="mt-1.5 text-[10px] text-muted-foreground/70">
            {t.generator.servingsHint}
          </p>
        </div>

        <div>
          <label htmlFor="meal-budget" className="field-label">
            {t.generator.budgetLabel}
          </label>
          <div className="mt-2 flex h-12 items-center gap-2 rounded-xl border border-border bg-paper px-3 transition-colors focus-within:border-forest/50">
            <span className="text-sm text-muted-foreground">
              {t.common.hkDollar}
            </span>
            <input
              id="meal-budget"
              type="number"
              inputMode="numeric"
              min={10}
              max={5000}
              step={10}
              value={budgetText}
              onChange={(event) => setBudgetText(event.target.value)}
              onBlur={(event) => commitBudget(event.currentTarget.value)}
              onKeyDown={(event) => {
                if (event.key === "Enter") event.currentTarget.blur();
              }}
              className="h-full w-full bg-transparent text-xl font-semibold tabular-nums text-ink outline-none [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
            />
          </div>
          <p className="mt-1.5 text-[10px] text-muted-foreground/70">
            {t.generator.budgetHint}
          </p>
        </div>

        <div>
          <label htmlFor="meal-dish-count" className="field-label">
            {t.generator.dishCountLabel}
          </label>
          <div className="mt-2 flex h-12 items-center rounded-xl border border-border bg-paper px-3 transition-colors focus-within:border-forest/50">
            <input
              id="meal-dish-count"
              type="number"
              inputMode="numeric"
              min={minDishCount}
              max={dishCountLimit}
              step={1}
              value={preferredDishCount ?? ""}
              placeholder={t.generator.dishCountPlaceholder}
              aria-describedby="meal-dish-count-hint"
              disabled={!hasMainOptions}
              onChange={(event) => {
                const value = event.currentTarget.value;
                if (value === "") {
                  onPreferredDishCountChange(null);
                  return;
                }
                const parsed = Number(value);
                if (Number.isInteger(parsed)) {
                  onPreferredDishCountChange(
                    Math.min(dishCountLimit, Math.max(minDishCount, parsed))
                  );
                }
              }}
              className="h-full w-full bg-transparent text-xl font-semibold tabular-nums text-ink outline-none placeholder:text-xs placeholder:font-normal placeholder:text-muted-foreground/60 [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
            />
          </div>
          <p className="mt-1.5 text-[10px] text-muted-foreground/70">
            <span id="meal-dish-count-hint">
              {t.generator.dishCountHint}
            </span>
          </p>
        </div>
      </div>

      <div className="mt-4 grid gap-2 sm:grid-cols-2">
        {[
          {
            id: "include-soup",
            label: t.generator.soupLabel,
            checked: includeSoup,
            onChange: onIncludeSoupChange,
            disabled: !hasSoupOptions,
          },
          {
            id: "include-dessert",
            label: t.generator.dessertLabel,
            checked: includeDessert,
            onChange: onIncludeDessertChange,
            disabled: !hasDessertOptions,
          },
        ].map((option) => (
          <label
            key={option.id}
            htmlFor={option.id}
            className={cn(
              "flex min-h-12 items-center justify-between rounded-xl border border-border bg-paper px-3.5 text-xs font-medium text-ink/80 transition-colors",
              option.disabled
                ? "cursor-not-allowed opacity-45"
                : "cursor-pointer hover:border-forest/30"
            )}
          >
            {option.label}
            <Switch
              id={option.id}
              checked={option.checked}
              disabled={option.disabled}
              onCheckedChange={option.onChange}
              aria-label={option.label}
            />
          </label>
        ))}
      </div>

      <div className="mt-4">
        <p className="field-label">{t.generator.preferenceLabel}</p>
        <div className="mt-2 grid gap-3 sm:grid-cols-2">
          <label className="block text-[10px] text-muted-foreground">
            {t.generator.cuisineLabel}
            <select
              value={preferences.cuisine}
              onChange={(event) =>
                onPreferencesChange({
                  ...preferences,
                  cuisine: event.target.value as CuisinePreference,
                })
              }
              className="mt-1.5 h-10 w-full rounded-xl border border-border bg-paper px-3 text-xs text-ink outline-none focus:border-forest/50 focus:ring-2 focus:ring-forest/10"
            >
              {[
                ["all", t.generator.cuisineOptions.all],
                ["chinese", t.generator.cuisineOptions.chinese],
                ["western", t.generator.cuisineOptions.western],
                ["international", t.generator.cuisineOptions.international],
              ].map(([value, label]) => (
                <option key={value} value={value}>{label}</option>
              ))}
            </select>
          </label>
          <fieldset className="min-w-0">
            <legend className="block text-[10px] text-muted-foreground">
              {t.generator.proteinLabel}
            </legend>
            <div className="mt-1.5 flex flex-wrap gap-1.5">
              <button
                type="button"
                aria-pressed={preferences.proteins.length === 0}
                onClick={() =>
                  onPreferencesChange({ ...preferences, proteins: [] })
                }
                className={cn(
                  "rounded-full border px-3 py-2 text-[11px] font-medium transition-colors",
                  preferences.proteins.length === 0
                    ? "border-forest bg-forest text-paper"
                    : "border-border bg-paper text-muted-foreground hover:border-forest/30 hover:text-ink"
                )}
              >
                {t.generator.proteinOptions.all}
              </button>
              {proteinOptions.map((option) => {
                const selected = preferences.proteins.includes(option.value);
                const disabled =
                  !availableProteins.includes(option.value) && !selected;
                return (
                  <button
                    key={option.value}
                    type="button"
                    aria-pressed={selected}
                    disabled={disabled}
                    onClick={() => toggleProtein(option.value)}
                    className={cn(
                      "rounded-full border px-3 py-2 text-[11px] font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-40",
                      selected
                        ? "border-forest bg-forest text-paper"
                        : "border-border bg-paper text-muted-foreground hover:border-forest/30 hover:text-ink"
                    )}
                  >
                    {option.label}
                  </button>
                );
              })}
            </div>
            <p className="mt-1.5 text-[10px] text-muted-foreground/70">
              {t.generator.proteinHint}
            </p>
          </fieldset>
          <fieldset className="min-w-0 sm:col-span-2">
            <legend className="block text-[10px] text-muted-foreground">
              {t.generator.spiceLabel}
            </legend>
            <div className="mt-1.5 flex flex-wrap gap-1.5">
              {spiceOptions.map((option) => {
                const selected = selectedSpice === option.value;
                const available = availableSpices.includes(option.value);
                return (
                  <button
                    key={option.value}
                    type="button"
                    aria-pressed={selected}
                    disabled={!available}
                    onClick={() =>
                      onPreferencesChange({
                        ...preferences,
                        spice: option.value,
                      })
                    }
                    className={cn(
                      "rounded-full border px-3 py-2 text-[11px] font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-40",
                      selected
                        ? "border-forest bg-forest text-paper"
                        : "border-border bg-paper text-muted-foreground hover:border-forest/30 hover:text-ink"
                    )}
                  >
                    {option.label}
                  </button>
                );
              })}
            </div>
            <p className="mt-1.5 text-[10px] text-muted-foreground/70">
              {t.generator.spiceHint}
            </p>
          </fieldset>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-1.5">
        {presets.map((preset) => (
          <button
            key={preset}
            type="button"
            onClick={() => {
              setBudgetText(String(preset));
              onBudgetChange(preset);
            }}
            className={cn(
              "rounded-full border px-3 py-1 text-[11px] font-medium tabular-nums transition-colors",
              budget === preset
                ? "border-forest bg-forest text-paper"
                : "border-border bg-transparent text-muted-foreground hover:border-forest/30 hover:text-ink"
            )}
          >
            ${preset}
          </button>
        ))}
        <span className="ml-auto flex items-center gap-1 text-[10px] text-muted-foreground/70">
          <Info className="size-3" />
          {fill(t.generator.minHint, { cost: formatCost(minCost) })}
        </span>
      </div>

      <button
        type="button"
        onClick={handleGenerate}
        className="group mt-5 flex h-[52px] w-full items-center justify-between rounded-full bg-forest pr-2 pl-6 text-sm font-medium text-paper transition-all hover:bg-forest/95 hover:shadow-[0_14px_30px_-18px_rgba(46,75,60,0.9)] active:scale-[0.99]"
      >
        <span className="flex items-center gap-2">
          <Shuffle className="size-4 text-sage" />
          {lang === "zh" ? t.generator.generate : t.generator.generate}
        </span>
        <span className="flex size-9 items-center justify-center rounded-full bg-paper/10 transition-transform group-hover:translate-x-0.5">
          <ArrowRight className="size-4" />
        </span>
      </button>

      <p className="mt-3 text-center text-[10px] leading-relaxed text-muted-foreground/60">
        {t.hero.note}
      </p>
    </div>
  );
}
