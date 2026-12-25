import React, { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import { site } from "./content";
import { DRIP_PATHS } from "./liquid";
import { useCart } from "./cart";
import { useLenis } from "./motion";

export const Arrow = () => (
  <span className="arrow" aria-hidden="true">
    ↗
  </span>
);

export function InstagramIcon() {
  return (
    <svg
      className="icon-svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="3" y="3" width="18" height="18" rx="4.5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.9" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function BagIcon() {
  return (
    <svg
      className="icon-svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M6 8h12l1 12H5L6 8Z" />
      <path d="M9 8V6a3 3 0 0 1 6 0v2" />
    </svg>
  );
}

export function MapPinIcon() {
  return (
    <svg
      className="icon-svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M12 21s7-5.8 7-11a7 7 0 1 0-14 0c0 5.2 7 11 7 11Z" />
      <circle cx="12" cy="10" r="2.6" />
    </svg>
  );
}

export function ExpandIcon() {
  return (
    <svg
      className="icon-svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M15 4h5v5M9 20H4v-5M20 4l-6 6M4 20l6-6" />
    </svg>
  );
}

/**
 * Full-width organic chocolate-drip SVG divider with subtle scroll-linked vertical shift.
 */
export function LiquidDivider({
  variant = "top",
  color = "#34180f",
  bg = "#fbf5ec",
  highlightColor = "rgba(244, 214, 174, 0.42)",
}) {
  const ref = useRef(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const yShift = useTransform(scrollYProgress, [0, 1], [-8, 12]);
  const pathSet = DRIP_PATHS[variant];

  return (
    <div
      ref={ref}
      className={`liquid-divider liquid-divider--${variant}`}
      style={{ background: bg }}
      aria-hidden="true"
    >
      <motion.svg
        viewBox="0 0 1440 140"
        preserveAspectRatio="none"
        style={reduced ? undefined : { y: yShift }}
      >
        <path d={pathSet.fill} fill={color} />
        <path
          d={pathSet.highlight}
          fill="none"
          stroke={highlightColor}
          strokeWidth="5"
          strokeLinecap="round"
        />
      </motion.svg>
    </div>
  );
}

export function Header({ transparent = false, heroFg = "#f7e6ce", isCourts = false }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const toggleRef = useRef(null);
  const { pathname } = useLocation();
  const { count, setOpen: openBag } = useCart();
  const lenis = useLenis();

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onEscape = (event) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onEscape);
    return () => document.removeEventListener("keydown", onEscape);
  }, [open]);

  const handleNavClick = (event) => {
    const link = event.target.closest("a");
    if (!link) return;
    setOpen(false);
    const href = link.getAttribute("href");
    if (href === "#visit") {
      const target = document.getElementById("visit");
      if (lenis && target) {
        event.preventDefault();
        lenis.scrollTo(target, { offset: -64 });
      }
      target?.focus({ preventScroll: true });
    }
  };

  const useHeroLight = transparent && !scrolled;
  const isDarkHeroText = heroFg.toLowerCase().startsWith("#2");

  return (
    <header
      className={`site-header ${useHeroLight ? "is-transparent" : "is-solid"} ${
        isCourts ? "is-courts" : ""
      }`}
      style={
        useHeroLight
          ? {
              color: heroFg,
              "--bag-badge-bg": isDarkHeroText ? "#2d1b0c" : "#fbf5ec",
              "--bag-badge-fg": isDarkHeroText ? "#fff8e7" : "#2b1810",
            }
          : {
              "--bag-badge-bg": isCourts ? "#d8ff3e" : "#f4d6ae",
              "--bag-badge-fg": isCourts ? "#0c0c0c" : "#2b1810",
            }
      }
    >
      <Link to="/" className="brand-mark" aria-label="One O 1 Coffee and atCOURT home">
        <span className="brand-mark-main">ONE O 1</span>
        <span className="brand-mark-sub">× atCOURT</span>
      </Link>

      <nav
        id="main-nav"
        className={`header-nav ${open ? "open" : ""}`}
        aria-label="Main navigation"
        onClick={handleNavClick}
      >
        <NavLink to="/" end>
          Home
        </NavLink>
        <NavLink to="/coffee">Menu</NavLink>
        <NavLink to="/courts">Courts</NavLink>
        <a href="#visit">Visit</a>
      </nav>

      <div className="header-right">
        <button
          type="button"
          className="bag-trigger"
          onClick={() => openBag(true)}
          aria-label={`Open order preview bag (${count} items)`}
        >
          <BagIcon />
          <span>Bag</span>
          <span className="bag-count">{count}</span>
        </button>

        <button
          ref={toggleRef}
          type="button"
          className="menu-toggle"
          aria-expanded={open}
          aria-controls="main-nav"
          onClick={() => setOpen((o) => !o)}
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>
    </header>
  );
}

/**
 * Accessible slide-over Prototype Bag / Order Preview Drawer.
 * Zero fake payment or checkout — clearly labeled as an in-store preview list.
 */
export function BagDrawer() {
  const { items, open, setOpen, updateQty, removeItem, clearCart, subtotal } =
    useCart();
  const reduced = useReducedMotion();
  const closeRef = useRef(null);

  useEffect(() => {
    if (!open) return;
    closeRef.current?.focus();
    const onKey = (event) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, setOpen]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="bag-backdrop"
          initial={reduced ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={reduced ? undefined : { opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={() => setOpen(false)}
        >
          <motion.aside
            className="bag-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Order preview bag"
            initial={reduced ? false : { x: "100%" }}
            animate={{ x: 0 }}
            exit={reduced ? undefined : { x: "100%" }}
            transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bag-head">
              <h2>Your Bag</h2>
              <button
                ref={closeRef}
                type="button"
                className="bag-close"
                onClick={() => setOpen(false)}
                aria-label="Close bag"
              >
                Close ×
              </button>
            </div>

            <div className="bag-body">
              {items.length === 0 ? (
                <div className="bag-empty">
                  <p>Your tasting list is empty.</p>
                  <span>Pick a drink from the hero or menu to build your list.</span>
                </div>
              ) : (
                <ul className="bag-list">
                  {items.map((item) => (
                    <li key={item.name} className="bag-item">
                      {item.image && (
                        <img
                          src={item.image}
                          alt=""
                          className="bag-item-thumb"
                        />
                      )}
                      <div className="bag-item-info">
                        <strong>{item.name}</strong>
                        <small>
                          {item.category} · {item.price}
                        </small>
                        <div className="bag-qty-row">
                          <button
                            type="button"
                            onClick={() => updateQty(item.name, -1)}
                            aria-label={`Decrease quantity of ${item.name}`}
                          >
                            −
                          </button>
                          <span>{item.qty}</span>
                          <button
                            type="button"
                            onClick={() => updateQty(item.name, 1)}
                            aria-label={`Increase quantity of ${item.name}`}
                          >
                            +
                          </button>
                          <button
                            type="button"
                            className="bag-remove"
                            onClick={() => removeItem(item.name)}
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                      <span className="bag-item-total">
                        ₹{item.priceValue * item.qty}
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="bag-foot">
              <div className="bag-subtotal">
                <span>Estimated subtotal</span>
                <strong>₹{subtotal}</strong>
              </div>
              <p className="bag-disclaimer">
                Prototype order list only — no online payment or ordering is
                connected. Please confirm latest menu &amp; prices in-store.
              </p>
              {items.length > 0 && (
                <button
                  type="button"
                  className="bag-clear"
                  onClick={clearCart}
                >
                  Clear list
                </button>
              )}
            </div>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/**
 * Full-width warm cinematic Café Atmosphere section ("Stay for a second glass.")
 * with subtle scroll-linked image parallax and shared Kondapur destination details.
 */
export function AtmosphereVisit() {
  const ref = useRef(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], [-22, 22]);
  const location = site.location;

  return (
    <section
      id="visit"
      tabIndex="-1"
      ref={ref}
      className="atmosphere-section"
      aria-label="Café atmosphere and Kondapur location"
    >
      <div className="atmosphere-bg">
        <motion.img
          src={site.photos.cafe.src}
          alt={site.photos.cafe.alt}
          loading="lazy"
          style={reduced ? undefined : { y: bgY, scale: 1.09 }}
        />
        <div className="atmosphere-scrim" aria-hidden="true" />
        <span className="ref-badge-float">REFERENCE PHOTO · NOT OUR VENUE</span>
      </div>

      <motion.div
        className="atmosphere-content"
        initial={reduced ? false : { opacity: 0, y: 22 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: "some" }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      >
        <p className="atmosphere-eyebrow">
          {location.area.toUpperCase()} · {location.city.toUpperCase()} · ONE
          SHARED ADDRESS
        </p>
        <h2>
          Stay for a <br />
          second glass.
        </h2>
        <p className="atmosphere-lead">
          One O 1 Coffee &amp; atCOURT Badminton share one destination in{" "}
          {location.area}, {location.city}. Unconfirmed street address, hours
          and contact details will be added once verified.
        </p>

        <div className="atmosphere-actions">
          <a
            href={location.venueMapUrl || location.areaMapUrl}
            target="_blank"
            rel="noreferrer"
            className="btn-cream"
          >
            <MapPinIcon />
            <span>
              {location.venueMapUrl
                ? "Find the venue on Maps"
                : `Explore ${location.area} on Maps`}
            </span>
            <Arrow />
          </a>
          <Link to="/courts" className="btn-outline-cream">
            <span>Discover atCOURT</span>
            <Arrow />
          </Link>
        </div>
        {!location.venueMapUrl && (
          <span className="atmosphere-pin-note">
            Area map only — venue pin pending.
          </span>
        )}

        <div
          className="atmosphere-socials"
          role="group"
          aria-label="Official Instagram accounts"
        >
          {Object.entries(site.brands).map(([key, brand]) => (
            <a
              key={key}
              href={brand.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="atmosphere-social-link"
              aria-label={`${brand.name} on Instagram (opens in a new tab)`}
            >
              <InstagramIcon />
              <span>
                {key === "coffee" ? "One O 1" : "atCOURT"} ({brand.handle})
              </span>
              <Arrow />
            </a>
          ))}
        </div>
      </motion.div>
    </section>
  );
}

/**
 * Monochrome isometric badminton court wireframe for /courts.
 */
export function CourtBlueprint() {
  return (
    <div
      className="court-blueprint"
      role="img"
      aria-label="Monochrome badminton court concept illustration, not our venue"
    >
      <div className="blueprint-top" aria-hidden="true">
        <span>atCOURT / CONCEPT WIREFRAME</span>
        <span className="blueprint-chip">CONCEPT</span>
      </div>
      <svg viewBox="0 0 640 460" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <g transform="translate(320 230) rotate(-18) translate(-260 -150)">
          <rect
            x="0"
            y="0"
            width="520"
            height="300"
            fill="rgba(255,255,255,0.03)"
            stroke="rgba(244,243,239,0.78)"
            strokeWidth="2.5"
          />
          <line x1="0" y1="28" x2="520" y2="28" stroke="rgba(244,243,239,0.45)" strokeWidth="1.5" />
          <line x1="0" y1="272" x2="520" y2="272" stroke="rgba(244,243,239,0.45)" strokeWidth="1.5" />
          <line x1="40" y1="0" x2="40" y2="300" stroke="rgba(244,243,239,0.45)" strokeWidth="1.5" />
          <line x1="480" y1="0" x2="480" y2="300" stroke="rgba(244,243,239,0.45)" strokeWidth="1.5" />
          <line x1="176" y1="0" x2="176" y2="300" stroke="rgba(244,243,239,0.65)" strokeWidth="1.8" />
          <line x1="344" y1="0" x2="344" y2="300" stroke="rgba(244,243,239,0.65)" strokeWidth="1.8" />
          <line x1="0" y1="150" x2="176" y2="150" stroke="rgba(244,243,239,0.55)" strokeWidth="1.5" />
          <line x1="344" y1="150" x2="520" y2="150" stroke="rgba(244,243,239,0.55)" strokeWidth="1.5" />
          <line
            x1="260"
            y1="-20"
            x2="260"
            y2="320"
            stroke="#d8ff3e"
            strokeWidth="3.5"
            strokeDasharray="10 6"
          />
          <circle cx="260" cy="-20" r="5" fill="#d8ff3e" />
          <circle cx="260" cy="320" r="5" fill="#d8ff3e" />
          <path
            d="M110 210 Q260 40 420 120"
            fill="none"
            stroke="#d8ff3e"
            strokeWidth="1.8"
            strokeDasharray="5 7"
            opacity="0.8"
          />
          <circle cx="420" cy="120" r="5.5" fill="#d8ff3e" />
        </g>
      </svg>
      <span className="blueprint-caption">
        CONCEPT ILLUSTRATION · NOT OUR VENUE
      </span>
    </div>
  );
}

export function Footer() {
  const lenis = useLenis();
  const scrollToTop = () => {
    if (lenis) lenis.scrollTo(0);
    else window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="site-footer">
      <div className="footer-brand">
        <strong>ONE O 1 × atCOURT</strong>
        <span>Kondapur, Hyderabad · Local Prototype V{site.version}</span>
      </div>
      <div className="footer-links" aria-label="Footer navigation">
        <Link to="/">Home</Link>
        <Link to="/coffee">Menu</Link>
        <Link to="/courts">Courts</Link>
      </div>
      <button
        type="button"
        className="footer-top-btn"
        onClick={scrollToTop}
        aria-label="Back to top"
      >
        Top ↑
      </button>
    </footer>
  );
}
