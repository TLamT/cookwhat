import RecipeCard from "@/components/RecipeCard";
import { useAppState } from "@/contexts/AppState";
import { useLanguage } from "@/contexts/LanguageContext";
import { RECIPE_MAP } from "@/data/recipes";
import { fill } from "@/lib/format";
import { ArrowRight, Heart } from "lucide-react";
import { Link } from "wouter";

export default function Favorites() {
  const { t } = useLanguage();
  const { favorites } = useAppState();
  const saved = favorites.map((id) => RECIPE_MAP[id]).filter(Boolean);

  return (
    <section className="container-wide pt-12 pb-4 sm:pt-16">
      <div className="max-w-2xl">
        <p className="eyebrow flex items-center gap-3 text-muted-foreground/70">
          <span className="h-px w-8 bg-terracotta" />
          {t.favorites.eyebrow}
        </p>
        <h1 className="mt-5 font-display text-5xl leading-[1.02] tracking-[-0.02em] text-ink sm:text-6xl">
          {t.favorites.title}
        </h1>
        <p className="mt-5 text-[15px] leading-relaxed text-muted-foreground">
          {t.favorites.subtitle}
        </p>
      </div>

      {saved.length > 0 ? (
        <>
          <p className="mt-8 border-t border-ink/10 pt-4 text-xs text-muted-foreground">
            {fill(t.favorites.count, { n: saved.length })}
          </p>
          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {saved.map((recipe) => (
              <RecipeCard key={recipe.id} recipe={recipe} />
            ))}
          </div>
        </>
      ) : (
        <div className="mt-12 flex flex-col items-center justify-center rounded-[1.75rem] border border-dashed border-border bg-oat/35 px-6 py-24 text-center">
          <span className="flex size-20 items-center justify-center rounded-full border border-border bg-cream text-terracotta/60">
            <Heart className="size-8" strokeWidth={1.3} />
          </span>
          <h2 className="mt-6 font-display text-3xl">{t.favorites.empty}</h2>
          <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted-foreground">
            {t.favorites.subtitle}
          </p>
          <Link
            href="/recipes"
            className="group mt-7 flex items-center gap-2 rounded-full bg-forest px-6 py-3 text-sm font-medium text-paper transition-colors hover:bg-forest/90"
          >
            {t.favorites.emptyCta}
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>
      )}
    </section>
  );
}
