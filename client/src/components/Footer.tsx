import { useLanguage } from "@/contexts/LanguageContext";
import { ArrowUpRight } from "lucide-react";
import { Link } from "wouter";
import Logo from "./Logo";

export default function Footer() {
  const { t, lang } = useLanguage();
  const year = new Date().getFullYear();

  return (
    <footer className="mt-24 bg-ink text-paper">
      <div className="container-wide py-16 sm:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.3fr_0.6fr_1fr]">
          <div>
            <Logo size="footer" className="text-paper" />
            <p className="mt-6 max-w-xs font-display text-2xl font-medium leading-snug text-paper/80">
              {t.footer.tagline}
            </p>
            <p className="mt-2 text-sm text-paper/45">
              {lang === "zh" ? t.brand.nameEn : t.brand.nameEn}
            </p>
          </div>

          <div>
            <p className="eyebrow text-paper/40">{t.footer.explore}</p>
            <ul className="mt-5 space-y-3 text-sm">
              {[
                { href: "/", label: t.nav.generator },
                { href: "/recipes", label: t.nav.recipes },
                { href: "/favorites", label: t.nav.favorites },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="group inline-flex items-center gap-1.5 text-paper/70 transition-colors hover:text-terracotta"
                  >
                    {link.label}
                    <ArrowUpRight className="size-3.5 opacity-0 transition-all group-hover:translate-x-0.5 group-hover:opacity-100" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="eyebrow text-paper/40">{t.footer.about}</p>
            <p className="mt-5 text-sm leading-relaxed text-paper/65">
              {t.footer.aboutText}
            </p>
            <p className="mt-5 text-xs leading-relaxed text-paper/35">
              {t.footer.disclaimer}
            </p>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-2 border-t border-paper/10 pt-6 text-xs text-paper/35 sm:flex-row sm:items-center sm:justify-between">
          <p>{t.footer.copyright.replace("{year}", String(year))}</p>
          <p className="tracking-[0.2em] uppercase">
            {lang === "zh" ? "HOME COOKING, SIMPLIFIED" : "家常便飯，隨心煮"}
          </p>
        </div>
      </div>
    </footer>
  );
}
