import React, { useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import { MotionConfig } from "motion/react";
import { Header, Footer, Button } from "./components";
import { Home, Coffee, Courts } from "./pages";
import { site } from "./content";

// Router lives in main.jsx so tests can supply a MemoryRouter without a browser.
export default function App() {
  const { pathname } = useLocation();
  useEffect(() => {
    const metadata = site.seo[pathname] || {
      title: "Page not found | One O 1 & atCOURT",
      description: "Page not found.",
    };
    document.title = metadata.title;
    document.querySelector('meta[name="description"]').content =
      metadata.description;
    window.scrollTo(0, 0);
    document.getElementById("main")?.focus({ preventScroll: true });
  }, [pathname]);
  return (
    <MotionConfig reducedMotion="user">
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main" tabIndex="-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/coffee" element={<Coffee />} />
          <Route path="/courts" element={<Courts />} />
          <Route
            path="*"
            element={
              <section className="section">
                <h1>Page not found.</h1>
                <Button to="/">Back to our place</Button>
              </section>
            }
          />
        </Routes>
      </main>
      <Footer />
    </MotionConfig>
  );
}
