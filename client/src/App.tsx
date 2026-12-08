import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { AppStateProvider, useAppState } from "@/contexts/AppState";
import { LanguageProvider, useLanguage } from "@/contexts/LanguageContext";
import { useEffect, useState, lazy, Suspense, type CSSProperties } from "react";
import { Route, Switch, useLocation } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import { Toaster } from "sonner";

const Home = lazy(() => import("@/pages/Home"));
const Recipes = lazy(() => import("@/pages/Recipes"));
const Favorites = lazy(() => import("@/pages/Favorites"));
const NotFound = lazy(() => import("@/pages/NotFound"));
const RecipeDialog = lazy(() => import("@/components/RecipeDialog"));
const ShoppingDrawer = lazy(() => import("@/components/ShoppingDrawer"));

function ScrollToTop() {
  const [location] = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location]);
  return null;
}

function RouteLoading() {
  const { lang } = useLanguage();
  return (
    <div
      role="status"
      aria-live="polite"
      aria-busy="true"
      className="container-wide flex min-h-[42vh] items-start py-16"
    >
      <span className="sr-only">{lang === "zh" ? "載入中" : "Loading"}</span>
      <span
        className="h-1.5 w-20 animate-pulse rounded-full bg-forest/35"
        aria-hidden="true"
      />
    </div>
  );
}

function Router() {
  return (
    <Suspense fallback={<RouteLoading />}>
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/recipes" component={Recipes} />
        <Route path="/favorites" component={Favorites} />
        <Route path="/404" component={NotFound} />
        <Route component={NotFound} />
      </Switch>
    </Suspense>
  );
}

function DeferredOverlays() {
  const { recipeDialog, shoppingOpen } = useAppState();
  const [hasOpenedRecipe, setHasOpenedRecipe] = useState(false);
  const [hasOpenedShopping, setHasOpenedShopping] = useState(false);

  useEffect(() => {
    if (recipeDialog) setHasOpenedRecipe(true);
  }, [recipeDialog]);

  useEffect(() => {
    if (shoppingOpen) setHasOpenedShopping(true);
  }, [shoppingOpen]);

  return (
    <>
      {hasOpenedRecipe && (
        <Suspense fallback={null}>
          <RecipeDialog />
        </Suspense>
      )}
      {hasOpenedShopping && (
        <Suspense fallback={null}>
          <ShoppingDrawer />
        </Suspense>
      )}
    </>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <LanguageProvider>
        <ThemeProvider defaultTheme="light">
          <AppStateProvider>
            <div className="flex min-h-screen flex-col">
              <ScrollToTop />
              <Header />
              <main className="flex-1">
                <Router />
              </main>
              <Footer />
            </div>
            <DeferredOverlays />
            <Toaster
              position="top-center"
              theme="light"
              toastOptions={{
                classNames: {
                  toast: "cookwhat-toast",
                  title: "font-medium",
                },
              }}
              style={
                {
                  "--normal-bg": "#FFFDF8",
                  "--normal-text": "#1E2A23",
                  "--normal-border": "#DED5C4",
                } as CSSProperties
              }
            />
          </AppStateProvider>
        </ThemeProvider>
      </LanguageProvider>
    </ErrorBoundary>
  );
}

export default App;
