import Footer from "@/components/Footer";
import Header from "@/components/Header";
import RecipeDialog from "@/components/RecipeDialog";
import ShoppingDrawer from "@/components/ShoppingDrawer";
import { AppStateProvider } from "@/contexts/AppState";
import { LanguageProvider } from "@/contexts/LanguageContext";
import NotFound from "@/pages/NotFound";
import Favorites from "@/pages/Favorites";
import Home from "@/pages/Home";
import Recipes from "@/pages/Recipes";
import { Toaster } from "sonner";
import { useEffect, type CSSProperties } from "react";
import { Route, Switch, useLocation } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";

function ScrollToTop() {
  const [location] = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location]);
  return null;
}

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/recipes" component={Recipes} />
      <Route path="/favorites" component={Favorites} />
      <Route path="/404" component={NotFound} />
      <Route component={NotFound} />
    </Switch>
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
            <RecipeDialog />
            <ShoppingDrawer />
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
