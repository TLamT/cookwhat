import { cn } from "@/lib/utils";
import { useLanguage } from "@/contexts/LanguageContext";
import { Link } from "wouter";

interface LogoProps {
  size?: "header" | "footer";
  className?: string;
}

export default function Logo({ size = "header", className }: LogoProps) {
  const { t } = useLanguage();
  const isFooter = size === "footer";

  return (
    <Link
      href="/"
      aria-label={t.brand.name}
      className={cn("group flex items-center gap-3", className)}
    >
      <span
        className={cn(
          "seal shrink-0 transition-transform duration-500 group-hover:rotate-6",
          isFooter ? "seal-lg text-paper/80" : "seal-sm text-forest"
        )}
        aria-hidden="true"
      >
        <span>{t.brand.seal}</span>
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "font-display font-medium tracking-tight",
            isFooter ? "text-3xl sm:text-4xl" : "text-[1.15rem] sm:text-xl"
          )}
        >
          {t.brand.name}
        </span>
        <span
          className={cn(
            "mt-1 uppercase tracking-[0.22em] text-muted-foreground",
            isFooter
              ? "text-[10px] text-paper/45"
              : "hidden text-[9px] sm:block"
          )}
        >
          {t.brand.tagline}
        </span>
      </span>
    </Link>
  );
}
