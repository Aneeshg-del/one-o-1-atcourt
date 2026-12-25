import React, { useEffect, useState } from "react";
import { Link, Routes, Route, useLocation } from "react-router-dom";
import { MotionConfig } from "motion/react";
import { CartProvider } from "./cart";
import { Header, Footer, BagDrawer } from "./components";
import { SmoothScrollProvider, useLenis } from "./motion";
import { Home, Coffee, Courts } from "./pages";
import { site } from "./content";

function AppShell() {
  const { pathname } = useLocation();
  const lenis = useLenis();
  const [heroTheme, setHeroTheme] = useState(site.featuredDrinks[0]);

  useEffect(() => {
    const metadata = site.seo[pathname] || {
      title: "Page not found | One O 1 & atCOURT",
      description: "Page not found.",
    };
    document.title = metadata.title;
    const desc = document.querySelector('meta[name="description"]');
    if (desc) desc.content = metadata.description;

    if (lenis) {
      lenis.scrollTo(0, { immediate: true });
    } else {
      try {
        window.scrollTo({ top: 0, left: 0, behavior: "instant" });
      } catch {
        window.scrollTo(0, 0);
      }
    }
    document.getElementById("main")?.focus({ preventScroll: true });
  }, [pathname, lenis]);

  const isHome = pathname === "/";
  const isCourts = pathname === "/courts";

  return (
    <div className={`app-shell ${isCourts ? "is-courts-route" : ""}`}>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Header
        transparent={isHome}
        heroFg={isHome ? heroTheme.fgColor : "#f7e6ce"}
        isCourts={isCourts}
      />
      <main id="main" tabIndex="-1">
        <Routes>
          <Route
            path="/"
            element={<Home onFlavourChange={setHeroTheme} />}
          />
          <Route path="/coffee" element={<Coffee />} />
          <Route path="/courts" element={<Courts />} />
          <Route
            path="*"
            element={
              <section className="not-found">
                <p className="eyebrow">404 / PAGE NOT FOUND</p>
                <h1>Page not found.</h1>
                <p>
                  That link doesn’t match a page here. Head back to One O 1
                  Coffee or jump straight to the menu or courts.
                </p>
                <Link to="/" className="btn-espresso">
                  Back to our place ↗
                </Link>
              </section>
            }
          />
        </Routes>
      </main>
      <Footer />
      <BagDrawer />
    </div>
  );
}

// Router lives in main.jsx so tests can supply a MemoryRouter without a browser.
export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <CartProvider>
        <SmoothScrollProvider>
          <AppShell />
        </SmoothScrollProvider>
      </CartProvider>
    </MotionConfig>
  );
}
