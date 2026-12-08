import { useAppState } from "@/contexts/AppState";
import { useLanguage } from "@/contexts/LanguageContext";
import { fill } from "@/lib/format";
import {
  formatQty,
  formatUnit,
  shoppingListText,
  type ShoppingItem,
} from "@/lib/meal";
import { cn } from "@/lib/utils";
import {
  Check,
  ClipboardCopy,
  ShoppingBasket,
  Trash2,
  X,
} from "lucide-react";
import { useLocation } from "wouter";
import { toast } from "sonner";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "./ui/dialog";

function ItemRow({
  item,
  lang,
  onToggle,
}: {
  item: ShoppingItem;
  lang: "zh" | "en";
  onToggle: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onToggle}
      className="group flex w-full items-center gap-3 border-b border-border/60 py-3 text-left last:border-0"
      aria-pressed={item.checked}
    >
      <span
        className={cn(
          "flex size-5 shrink-0 items-center justify-center rounded-md border transition-all",
          item.checked
            ? "border-forest bg-forest text-paper"
            : "border-border bg-cream group-hover:border-forest/50"
        )}
      >
        {item.checked && <Check className="size-3.5" strokeWidth={2.4} />}
      </span>
      <span
        className={cn(
          "flex-1 text-sm transition-colors",
          item.checked ? "text-muted-foreground line-through" : "text-ink/85"
        )}
      >
        {item.name[lang]}
      </span>
      <span
        className={cn(
          "whitespace-nowrap text-xs font-medium tabular-nums",
          item.checked ? "text-muted-foreground/60" : "text-ink/60"
        )}
      >
        {formatQty(item.qty)} {formatUnit(item.unit, item.qty, lang)}
      </span>
    </button>
  );
}

export default function ShoppingDrawer() {
  const { lang, t } = useLanguage();
  const {
    shopping,
    shoppingSource,
    shoppingOpen,
    closeShopping,
    toggleShoppingItem,
    setAllShoppingChecked,
    clearShopping,
  } = useAppState();
  const [, setLocation] = useLocation();

  const checked = shopping.filter((item) => item.checked).length;
  const allChecked = shopping.length > 0 && checked === shopping.length;
  const ingredients = shopping.filter((item) => item.kind === "ingredient");
  const seasonings = shopping.filter((item) => item.kind === "seasoning");

  const sourceLabel = shoppingSource
    ? shoppingSource.kind === "meal"
      ? fill(t.shopping.sourceMeal, { n: shoppingSource.servings })
      : `${t.shopping.sourceRecipe} · ${shoppingSource.recipe.name[lang]}`
    : t.shopping.savedList;

  const handleCopy = async () => {
    const text = shoppingListText(
      shopping,
      lang,
      `${t.shopping.title} — ${sourceLabel}`
    );
    try {
      await navigator.clipboard.writeText(text);
      toast.success(t.shopping.copied);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = text;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
      toast.success(t.shopping.copied);
    }
  };

  return (
    <Dialog
      open={shoppingOpen}
      onOpenChange={(open) => {
        if (!open) closeShopping();
      }}
    >
      <DialogContent
        showCloseButton={false}
        className="shopping-sheet flex w-full max-w-[440px] flex-col gap-0 overflow-hidden border-l border-border bg-paper p-0 sm:max-w-[440px]"
      >
        <div className="flex h-full min-h-0 flex-col">
          <header className="border-b border-border px-6 pt-7 pb-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="eyebrow text-muted-foreground/70">
                  SHOPPING LIST · 買餸
                </p>
                <DialogTitle className="mt-2 font-display text-3xl leading-none">
                  {t.shopping.title}
                </DialogTitle>
                <DialogDescription className="mt-2 text-sm text-muted-foreground">
                  {t.shopping.subtitle}
                </DialogDescription>
              </div>
              <DialogClose
                className="flex size-9 shrink-0 items-center justify-center rounded-full border border-border bg-cream text-ink/60 transition-colors hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest"
                aria-label={t.shopping.close}
              >
                <X className="size-4" />
              </DialogClose>
            </div>
            {shopping.length > 0 && (
              <p className="mt-4 inline-flex rounded-full bg-oat px-3 py-1 text-[11px] font-medium text-ink/60">
                {sourceLabel}
              </p>
            )}
          </header>

          {shopping.length === 0 ? (
            <div className="flex flex-1 flex-col items-center justify-center px-8 pb-16 text-center">
              <span className="flex size-20 items-center justify-center rounded-full border border-dashed border-border bg-cream text-muted-foreground/50">
                <ShoppingBasket className="size-8" strokeWidth={1.3} />
              </span>
              <h3 className="mt-6 font-display text-2xl">
                {t.shopping.empty}
              </h3>
              <p className="mt-2 max-w-xs text-sm leading-relaxed text-muted-foreground">
                {t.shopping.emptyHint}
              </p>
              <button
                type="button"
                onClick={() => {
                  closeShopping();
                  setLocation("/");
                }}
                className="mt-6 rounded-full bg-forest px-6 py-2.5 text-sm font-medium text-paper transition-colors hover:bg-forest/90"
              >
                {t.shopping.emptyCta}
              </button>
            </div>
          ) : (
            <>
              <div className="min-h-0 flex-1 overflow-y-auto px-6 py-5">
                {ingredients.length > 0 && (
                  <section>
                    <h3 className="eyebrow mb-1 text-muted-foreground/60">
                      {t.shopping.ingredientsGroup}
                    </h3>
                    {ingredients.map((item) => (
                      <ItemRow
                        key={item.id}
                        item={item}
                        lang={lang}
                        onToggle={() => toggleShoppingItem(item.id)}
                      />
                    ))}
                  </section>
                )}

                {seasonings.length > 0 && (
                  <section className="mt-6">
                    <h3 className="eyebrow mb-1 text-muted-foreground/60">
                      {t.shopping.seasoningsGroup}
                    </h3>
                    {seasonings.map((item) => (
                      <ItemRow
                        key={item.id}
                        item={item}
                        lang={lang}
                        onToggle={() => toggleShoppingItem(item.id)}
                      />
                    ))}
                  </section>
                )}

                <p className="mt-6 border-t border-dashed border-border pt-4 text-[11px] leading-relaxed text-muted-foreground/70">
                  {t.shopping.quantityNote}
                </p>
              </div>

              <footer className="border-t border-border bg-cream px-6 py-5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium text-ink/70">
                    {t.shopping.checked
                      .replace("{checked}", String(checked))
                      .replace("{total}", String(shopping.length))}
                  </span>
                  <span className="text-muted-foreground">
                    {fill(t.shopping.items, { n: shopping.length })}
                  </span>
                </div>
                <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-oat">
                  <div
                    className="h-full rounded-full bg-forest transition-[width] duration-300"
                    style={{
                      width: `${(checked / shopping.length) * 100}%`,
                    }}
                  />
                </div>

                <div className="mt-4 grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setAllShoppingChecked(!allChecked)}
                    className="flex h-10 items-center justify-center rounded-full border border-border bg-paper px-3 text-xs font-medium text-ink/70 transition-colors hover:border-forest/40 hover:text-ink"
                  >
                    {allChecked ? t.shopping.uncheckAll : t.shopping.checkAll}
                  </button>
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="flex h-10 items-center justify-center gap-1.5 rounded-full bg-forest px-3 text-xs font-medium text-paper transition-colors hover:bg-forest/90"
                  >
                    <ClipboardCopy className="size-3.5" />
                    {t.shopping.copy}
                  </button>
                </div>
                <button
                  type="button"
                  onClick={clearShopping}
                  className="mx-auto mt-3 flex items-center gap-1.5 text-[11px] text-muted-foreground/70 transition-colors hover:text-terracotta"
                >
                  <Trash2 className="size-3" />
                  {t.shopping.clear}
                </button>
              </footer>
            </>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
