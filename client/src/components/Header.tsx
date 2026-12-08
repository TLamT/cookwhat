import { useAppState } from "@/contexts/AppState";
import { useLanguage } from "@/contexts/LanguageContext";
import { cn } from "@/lib/utils";
import { Heart, ShoppingBasket } from "lucide-react";
import { Link, useLocation } from "wouter";
import Logo from "./Logo";

export default function Header() {
  const { t, lang, setLang } = useLanguage();
  const { shopping, openShopping } = useAppState();
  const [location] = useLocation();

  const links = [
    { href: "/", label: t.nav.generator },
    { href: "/recipes", label: t.nav.recipes },
    { href: "/favorites", label: t.nav.favorites },
  ];

  const isActive = (href: string) =>
    href === "/" ? location === "/" : location.startsWith(href);

  return (
    <header className="sticky top-0 z-40 border-b border-border/80 bg-paper/90 backdrop-blur-md">
      <div className="container-wide flex h-[72px] items-center justify-between gap-3">
        <Logo />

        <nav
          className="hidden items-center gap-1 md:flex"
          aria-label={t.nav.main}
        >
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "relative rounded-full px-4 py-2 text-sm font-medium transition-colors",
                isActive(link.href)
                  ? "bg-forest text-paper"
                  : "text-ink/70 hover:bg-oat/70 hover:text-ink"
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-1.5 sm:gap-2">
          <div
            className="flex items-center rounded-full border border-border bg-cream p-0.5"
            role="group"
            aria-label={t.lang.toggle}
          >
            {(["zh", "en"] as const).map((code) => (
              <button
                key={code}
                type="button"
                onClick={() => setLang(code)}
                className={cn(
                  "rounded-full px-2.5 py-1.5 text-[11px] font-semibold tracking-wide transition-colors sm:px-3",
                  lang === code
                    ? "bg-forest text-paper"
                    : "text-muted-foreground hover:text-ink"
                )}
                aria-pressed={lang === code}
              >
                {code === "zh" ? "中" : "EN"}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={openShopping}
            className="group relative flex h-10 items-center gap-2 rounded-full border border-border bg-cream px-3 text-sm font-medium transition-colors hover:border-forest/40 hover:bg-oat/60"
            aria-label={t.nav.shopping}
          >
            <ShoppingBasket className="size-4" strokeWidth={1.7} />
            <span className="hidden lg:inline">{t.nav.shopping}</span>
            {shopping.length > 0 && (
              <span className="flex min-w-5 items-center justify-center rounded-full bg-terracotta px-1.5 py-0.5 text-[10px] font-semibold text-white">
                {shopping.length}
              </span>
            )}
          </button>
        </div>
      </div>

      <nav
        className="container-wide flex items-center gap-1 pb-3 md:hidden"
        aria-label={t.nav.mobile}
      >
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className={cn(
              "flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition-colors",
              isActive(link.href)
                ? "bg-forest text-paper"
                : "text-muted-foreground hover:bg-oat/70"
            )}
          >
            {link.href === "/favorites" && (
              <Heart className="size-3" strokeWidth={1.8} />
            )}
            {link.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
