import { useLanguage } from "@/contexts/LanguageContext";
import { ArrowLeft } from "lucide-react";
import { useEffect } from "react";
import { Link, useLocation } from "wouter";

// Hosting answers this path with HTTP 404 while still serving the app.
const NOT_FOUND_PATH = "/404";

// Render for unknown routes and for items the server confirmed missing (e.g. `/page/:id`).
// The redirect is irreversible: never render while loading, on other errors, or before auth resolves.
export default function NotFound() {
  const { t } = useLanguage();
  const [, setLocation] = useLocation();

  useEffect(() => {
    const robots = document.createElement("meta");
    robots.name = "robots";
    robots.content = "noindex";
    document.head.appendChild(robots);

    // Full-page navigation: a client-side route change sends no request, so no 404 status.
    if (window.location.pathname.replace(/\/$/, "") !== NOT_FOUND_PATH) {
      window.location.replace(NOT_FOUND_PATH);
    }

    return () => robots.remove();
  }, []);

  return (
    <section className="container-wide flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
      <p className="eyebrow text-muted-foreground/60">
        {t.notFound.eyebrow}
      </p>
      <h1 className="mt-5 max-w-2xl font-display text-5xl leading-[1.02] text-ink sm:text-6xl">
        {t.notFound.title}
      </h1>
      <p className="mt-5 max-w-md text-sm leading-relaxed text-muted-foreground">
        {t.notFound.body}
      </p>
      <Link
        href="/"
        onClick={() => setLocation("/")}
        className="group mt-8 flex items-center gap-2 rounded-full bg-forest px-6 py-3 text-sm font-medium text-paper transition-colors hover:bg-forest/90"
      >
        <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-0.5" />
        {t.notFound.cta}
      </Link>
    </section>
  );
}
