import React, { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { motion, useReducedMotion } from "motion/react";
import { site } from "./content";

export const Arrow = () => <span aria-hidden="true">↗</span>;

export function Button({ to, children, variant = "coffee" }) {
  return (
    <Link className={`button button--${variant}`} to={to}>
      {children}
      <Arrow />
    </Link>
  );
}

export function BrandLogo({ brand }) {
  const data = site.brands[brand];
  return data.logo ? (
    <img
      className={`brand-logo brand-logo--${brand}`}
      src={data.logo}
      alt={data.name}
    />
  ) : (
    <span className={`brand-wordmark brand-wordmark--${brand}`}>
      {data.wordmark}
    </span>
  );
}

function SharedWordmark() {
  return (
    <>
      <BrandLogo brand="coffee" />
      <span className="brand-cross" aria-hidden="true">
        ×
      </span>
      <BrandLogo brand="courts" />
    </>
  );
}

export function Reveal({ children, className = "" }) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduced ? false : { opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{ duration: 0.4 }}
    >
      {children}
    </motion.div>
  );
}

export function Photo({ asset, className = "", priority = false, children }) {
  return (
    <figure className={`photo ${className}`}>
      <img
        src={asset.src}
        alt={asset.alt}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
        width={asset.width}
        height={asset.height}
      />
      {asset.isReference && (
        <figcaption>REFERENCE PHOTO · NOT OUR VENUE</figcaption>
      )}
      {children}
    </figure>
  );
}

export function Shuttle({ className = "" }) {
  return (
    <svg
      className={`shuttle ${className}`}
      aria-hidden="true"
      viewBox="0 0 100 140"
    >
      <path d="M35 100 12 15 Q50 2 88 15 L65 100Z" fill="currentColor" />
      <path
        d="M35 100 25 12 M43 100 40 8 M57 100 60 8 M65 100 75 12 M22 45H78 M29 70H71"
        fill="none"
        stroke="var(--court-red)"
        strokeWidth="2"
      />
      <path
        d="M35 100H65V115A15 15 0 0 1 35 115Z"
        fill="var(--court-yellow)"
        stroke="var(--court-ink)"
        strokeWidth="2"
      />
    </svg>
  );
}

export function CourtArt({ small = false }) {
  return (
    <div
      className={`court-art ${small ? "small" : ""}`}
      role="img"
      aria-label="Coral badminton court concept illustration, not our venue"
    >
      <div className="court-lines" aria-hidden="true">
        <i />
        <b />
        <em />
      </div>
      <span className="court-label">atCOURT / BADMINTON</span>
      <span className="court-stamp" aria-hidden="true">
        LET’S <br />
        PLAY!<span>✳</span>
      </span>
      <Shuttle />
      <span className="art-label">CONCEPT ILLUSTRATION · NOT OUR VENUE</span>
    </div>
  );
}

export function BrandConnection() {
  return (
    <div
      className="brand-connection"
      aria-label="Coffee and badminton, two rhythms at one address"
    >
      <svg aria-hidden="true" viewBox="0 0 90 70">
        <path
          d="M16 23H59V40Q59 57 38 57Q16 57 16 40Z M59 27H68Q82 27 78 37Q76 45 59 44 M12 61H68 M27 15Q20 9 27 3 M44 15Q37 9 44 3"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
        />
      </svg>
      <span className="connection-line" aria-hidden="true">
        ······ <span>×</span> ······
      </span>
      <Shuttle />
      <span className="connection-caption">A LITTLE PAUSE. A LITTLE PLAY.</span>
    </div>
  );
}

export function Header() {
  const [open, setOpen] = useState(false);
  const toggle = useRef(null);
  const { pathname } = useLocation();
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    function onEscape(event) {
      if (event.key === "Escape") {
        setOpen(false);
        toggle.current?.focus();
      }
    }
    document.addEventListener("keydown", onEscape);
    return () => document.removeEventListener("keydown", onEscape);
  }, [open]);
  return (
    <header className="site-header">
      <Link to="/" className="wordmark" aria-label="One O 1 and atCOURT home">
        <SharedWordmark />
      </Link>
      <button
        ref={toggle}
        className="menu-toggle"
        aria-expanded={open}
        aria-controls="main-nav"
        onClick={() => setOpen(!open)}
      >
        {open ? "Close" : "Menu"}{" "}
        <span aria-hidden="true">{open ? "−" : "+"}</span>
      </button>
      <nav
        id="main-nav"
        className={open ? "open" : ""}
        aria-label="Main navigation"
        onClick={(event) => {
          const link = event.target.closest("a");
          if (link) {
            setOpen(false);
            // Same-page links don't trigger the route focus effect.
            if (link.getAttribute("href") === "#visit")
              document.getElementById("visit")?.focus({ preventScroll: true });
            else if (link.getAttribute("href") === pathname)
              document.getElementById("main")?.focus({ preventScroll: true });
          }
        }}
      >
        <NavLink to="/" end>
          Our place
        </NavLink>
        <NavLink to="/coffee">The coffee</NavLink>
        <NavLink to="/courts">The courts</NavLink>
        <a href="#visit" className="visit-link">
          Find us <Arrow />
        </a>
      </nav>
    </header>
  );
}

export function Visit() {
  const location = site.location;
  return (
    <section id="visit" tabIndex="-1" className="visit section">
      <div>
        <p className="eyebrow">TWO BRANDS. ONE ADDRESS.</p>
        <h2>
          See you in <br />
          <em>{location.area}.</em>
        </h2>
      </div>
      <div className="visit-info">
        <p className="location">
          {location.area}, {location.city} <br />
          {location.region}
        </p>
        <p>
          One O 1 Coffee & atCOURT Badminton share one location, with two ways
          to spend your time.
        </p>
        {location.address && <p>{location.address}</p>}
        {location.hours && <p>Hours: {location.hours}</p>}
        {location.contact && <p>Contact: {location.contact}</p>}
        {(!location.address || !location.hours || !location.contact) && (
          <p className="muted">
            Unconfirmed address, contact details and opening hours will be added
            after verification.
          </p>
        )}
        <a
          className="text-link"
          href={location.venueMapUrl || location.areaMapUrl}
          target="_blank"
          rel="noreferrer"
        >
          {location.venueMapUrl
            ? "Find the venue on Maps"
            : `Explore ${location.area} on Maps`}
          <Arrow />
        </a>
        {!location.venueMapUrl && (
          <span className="fine-print">Area map only — venue pin pending.</span>
        )}
        <div
          className="social-links"
          role="group"
          aria-label="Official Instagram accounts"
        >
          {Object.entries(site.brands).map(([key, brand]) => (
            <a
              key={key}
              className="text-link"
              href={brand.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${brand.name} on Instagram (opens in a new tab)`}
            >
              {key === "coffee" ? "One O 1" : "atCOURT"} Instagram <Arrow />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="site-footer">
      <Link to="/" className="wordmark" aria-label="One O 1 and atCOURT home">
        <SharedWordmark />
      </Link>
      <p>A little pause. A little play.</p>
      <span>LOCAL PROTOTYPE / V{site.version}</span>
    </footer>
  );
}
