import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { site } from "./content";
import { FlavourHero } from "./FlavourHero";
import {
  Arrow,
  AtmosphereVisit,
  CourtBlueprint,
  ExpandIcon,
  InstagramIcon,
  LiquidDivider,
} from "./components";
import { TiltCard } from "./motion";
import { useCart } from "./cart";

function MenuLedger({ showHeading = true }) {
  const categories = site.coffee.menuCategories;
  const [selectedCat, setSelectedCat] = useState("all");
  const [addedKey, setAddedKey] = useState(null);
  const { addItem } = useCart();

  const totalItems = categories.reduce((sum, c) => sum + c.items.length, 0);
  const visibleCategories =
    selectedCat === "all"
      ? categories
      : categories.filter((c) => c.id === selectedCat);

  const handleAdd = (category, item) => {
    addItem({ ...item, category: category.title });
    const k = `${category.id}-${item.name}`;
    setAddedKey(k);
    window.setTimeout(() => {
      setAddedKey((prev) => (prev === k ? null : prev));
    }, 1200);
  };

  return (
    <div id="menu" className="full-menu-wrap">
      {showHeading && (
        <div className="full-menu-head">
          <h3>Full café menu</h3>
          <span>{totalItems} items · Sample listing</span>
        </div>
      )}

      <div
        className="menu-filter-bar"
        role="tablist"
        aria-label="Filter menu categories"
      >
        <button
          type="button"
          role="tab"
          aria-selected={selectedCat === "all"}
          className={`menu-filter-pill ${selectedCat === "all" ? "is-active" : ""}`}
          onClick={() => setSelectedCat("all")}
        >
          All ({totalItems})
        </button>
        {categories.map((cat) => (
          <button
            key={cat.id}
            type="button"
            role="tab"
            aria-selected={selectedCat === cat.id}
            className={`menu-filter-pill ${
              selectedCat === cat.id ? "is-active" : ""
            }`}
            onClick={() => setSelectedCat(cat.id)}
          >
            {cat.title} ({cat.items.length})
          </button>
        ))}
      </div>

      <div className="menu-groups">
        {visibleCategories.map((category) => (
          <div className="menu-group" key={category.id}>
            <div className="menu-group-header">
              <h4>{category.title}</h4>
              <p>{category.subtitle}</p>
            </div>
            <ul className="menu-rows">
              {category.items.map((item) => {
                const k = `${category.id}-${item.name}`;
                const justAdded = addedKey === k;
                return (
                  <li key={item.name} className="menu-row">
                    <div className="menu-row-info">
                      <span className="menu-row-name">
                        {item.name}
                        {item.bestseller && (
                          <span className="bestseller-tag">Bestseller</span>
                        )}
                      </span>
                      <span className="menu-row-note">{item.note}</span>
                    </div>
                    <div className="menu-row-actions">
                      <span className="menu-row-price">{item.price}</span>
                      <button
                        type="button"
                        className={`row-add-btn ${justAdded ? "is-added" : ""}`}
                        onClick={() => handleAdd(category, item)}
                        aria-label={`Add ${item.name} to bag`}
                      >
                        {justAdded ? "Added ✓" : "+ Add"}
                      </button>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>

      <p className="menu-disclaimer">{site.coffee.menuDisclaimer}</p>
    </div>
  );
}

function PickYourGlass() {
  const scrollRef = useRef(null);
  const { addItem } = useCart();
  const [addedId, setAddedId] = useState(null);

  const scrollTrack = (dir) => {
    const el = scrollRef.current;
    if (!el) return;
    const card = el.querySelector(".glass-card");
    const step = card ? card.getBoundingClientRect().width + 24 : 340;
    el.scrollBy({ left: dir * step, behavior: "smooth" });
  };

  const handleAdd = (drink) => {
    addItem(drink);
    setAddedId(drink.id);
    window.setTimeout(() => {
      setAddedId((prev) => (prev === drink.id ? null : prev));
    }, 1300);
  };

  return (
    <section className="pick-section" aria-label="Pick your glass">
      <div className="pick-head">
        <div>
          <p className="eyebrow-dark">ONE O 1 COFFEE · SIGNATURE POURS</p>
          <h2>Pick your glass.</h2>
          <p className="pick-lead">
            Four featured pours straight from our Hyderabad menu — styled in
            their own flavour worlds.
          </p>
        </div>
        <div className="pick-arrows" aria-label="Scroll featured drinks">
          <button
            type="button"
            className="pick-arrow-btn"
            aria-label="Scroll cards left"
            onClick={() => scrollTrack(-1)}
          >
            ←
          </button>
          <button
            type="button"
            className="pick-arrow-btn"
            aria-label="Scroll cards right"
            onClick={() => scrollTrack(1)}
          >
            →
          </button>
        </div>
      </div>

      <div ref={scrollRef} className="glass-carousel">
        {site.featuredDrinks.map((drink) => {
          const justAdded = addedId === drink.id;
          return (
            <article
              key={drink.id}
              className="glass-card"
              style={{
                background: drink.cardBg,
                color: drink.fgColor,
                "--card-cta-bg": drink.ctaBg,
                "--card-cta-fg": drink.ctaFg,
              }}
            >
              <div className="glass-card-visual">
                <span className="glass-card-word" aria-hidden="true">
                  {drink.displayWord}
                </span>
                <img
                  src={drink.image}
                  alt={drink.alt}
                  loading="lazy"
                  width={drink.imageWidth}
                  height={drink.imageHeight}
                />
                {drink.bestseller && (
                  <span className="glass-card-badge">Bestseller</span>
                )}
              </div>
              <div className="glass-card-body">
                <h3>{drink.name}</h3>
                <p>{drink.description}</p>
                <div className="glass-card-foot">
                  <strong className="glass-card-price">{drink.price}</strong>
                  <button
                    type="button"
                    className="glass-card-cta"
                    onClick={() => handleAdd(drink)}
                  >
                    {justAdded ? "Added ✓" : "Add to bag +"}
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      <p className="pick-concept-disclaimer">
        Featured glass renders are illustrative studio concepts, not actual
        product photographs.
      </p>

      <MenuLedger showHeading />
    </section>
  );
}

function DestinationStory() {
  return (
    <section
      className="destination-story"
      aria-label="One destination, two rhythms"
    >
      <div className="story-head">
        <div>
          <p className="eyebrow-dark">ONE DESTINATION · TWO RHYTHMS</p>
          <h2>
            Pause for coffee. <br />
            Stay for the rally.
          </h2>
        </div>
        <p className="story-lead">{site.home.rhythmsLead}</p>
      </div>

      <div className="story-grid">
        {site.home.rhythms.map((item) => (
          <article
            key={item.num}
            className={`story-card story-card--${item.tone}`}
          >
            <div className="story-card-top">
              <span className="story-num">{item.num}</span>
              <span className="story-tag">{item.tag}</span>
            </div>
            <h3>{item.title}</h3>
            <p>{item.description}</p>
            {item.link.startsWith("#") ? (
              <a href={item.link} className="story-link">
                {item.linkLabel} <Arrow />
              </a>
            ) : (
              <Link to={item.link} className="story-link">
                {item.linkLabel} <Arrow />
              </Link>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}

export function Home({ onFlavourChange }) {
  const [activeFlavour, setActiveFlavour] = useState(site.featuredDrinks[0]);

  const handleFlavourChange = (drink) => {
    setActiveFlavour(drink);
    onFlavourChange?.(drink);
  };

  return (
    <>
      <FlavourHero onFlavourChange={handleFlavourChange} />
      <LiquidDivider
        variant="top"
        color={activeFlavour.bg}
        bg="#fbf5ec"
        highlightColor={activeFlavour.liquidHighlight}
      />
      <DestinationStory />
      <PickYourGlass />
      <LiquidDivider
        variant="bottom"
        color="#24130c"
        bg="#fbf5ec"
        highlightColor="rgba(244, 214, 174, 0.34)"
      />
      <AtmosphereVisit />
    </>
  );
}

function PhotoLightbox({ asset, onClose }) {
  const closeRef = useRef(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    closeRef.current?.focus();
    const onKey = (event) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <motion.div
      className="lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={asset.alt}
      initial={reduced ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={reduced ? undefined : { opacity: 0 }}
      transition={{ duration: 0.2 }}
      onClick={onClose}
    >
      <motion.div
        className="lightbox-dialog"
        initial={reduced ? false : { opacity: 0, scale: 0.96, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={reduced ? undefined : { opacity: 0, scale: 0.96, y: 8 }}
        transition={{ duration: 0.25 }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="lightbox-top">
          <span className="ref-stamp">REFERENCE PHOTO · NOT OUR VENUE</span>
          <button
            ref={closeRef}
            type="button"
            className="lightbox-close"
            onClick={onClose}
            aria-label="Close photo preview"
          >
            Close ×
          </button>
        </div>
        <div className="lightbox-frame">
          <img src={asset.src} alt={asset.alt} />
        </div>
        <div className="lightbox-meta">
          <p>{asset.caption || asset.alt}</p>
          {asset.source && (
            <a
              href={asset.source}
              target="_blank"
              rel="noopener noreferrer"
              className="lightbox-source"
            >
              Unsplash Reference <Arrow />
            </a>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}

export function Coffee() {
  const [lightboxKey, setLightboxKey] = useState(null);
  const triggerRef = useRef(null);

  const openLightbox = (key, event) => {
    triggerRef.current = event.currentTarget;
    setLightboxKey(key);
  };

  const closeLightbox = () => {
    setLightboxKey(null);
    triggerRef.current?.focus();
  };

  return (
    <div className="coffee-page">
      <section className="coffee-page-hero">
        <div className="coffee-page-copy">
          <p className="eyebrow-light">ONE O 1 COFFEE · KONDAPUR</p>
          <h1>Pick your glass.</h1>
          <p>{site.coffee.story}</p>
          <a href="#menu" className="btn-coffee-jump">
            <span>Jump to Menu (25)</span>
            <span aria-hidden="true">↓</span>
          </a>
        </div>
        <div className="coffee-page-visual">
          <img
            src={site.featuredDrinks[0].image}
            alt={site.featuredDrinks[0].alt}
            width={site.featuredDrinks[0].imageWidth}
            height={site.featuredDrinks[0].imageHeight}
          />
          <span className="coffee-concept-chip">
            Illustrative studio concept
          </span>
        </div>
      </section>

      <LiquidDivider
        variant="top"
        color="#542a1c"
        bg="#fbf5ec"
        highlightColor="#b7784e"
      />

      <section className="pick-section">
        <section className="coffee-philosophy" aria-label="Café philosophy">
          <div className="story-head">
            <div>
              <p className="eyebrow-dark">CAFÉ PHILOSOPHY</p>
              <h2>
                Built for slow mornings <br />
                &amp; post-match pauses.
              </h2>
            </div>
            <p className="story-lead">{site.coffee.philosophyLead}</p>
          </div>

          <div className="story-grid">
            {site.coffee.philosophy.map((pillar) => (
              <article key={pillar.num} className="story-card story-card--coffee">
                <div className="story-card-top">
                  <span className="story-num">{pillar.num}</span>
                  <span className="story-tag">{pillar.label}</span>
                </div>
                <h3>{pillar.title}</h3>
                <p>{pillar.description}</p>
              </article>
            ))}
          </div>
        </section>

        <MenuLedger showHeading />

        <div className="lookbook-wrap">
          <div className="lookbook-head">
            <h2>Atmosphere references.</h2>
            <p>
              Temporary stock imagery until official venue photographs are
              supplied. Click any image to inspect.
            </p>
          </div>
          <div className="lookbook-grid">
            {site.coffee.gallery.map((key, idx) => (
              <button
                key={key}
                type="button"
                className="lookbook-card"
                onClick={(e) => openLightbox(key, e)}
                aria-label={`Inspect reference photo ${idx + 1}: ${site.photos[key].alt}`}
              >
                <figure>
                  <img
                    src={site.photos[key].src}
                    alt={site.photos[key].alt}
                    loading="lazy"
                  />
                  <figcaption className="ref-stamp">
                    REFERENCE PHOTO · NOT OUR VENUE
                  </figcaption>
                  <span className="lookbook-zoom" aria-hidden="true">
                    <ExpandIcon />
                  </span>
                </figure>
                <span className="lookbook-cap">{site.photos[key].caption}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      <LiquidDivider
        variant="bottom"
        color="#24130c"
        bg="#fbf5ec"
        highlightColor="rgba(244, 214, 174, 0.34)"
      />
      <AtmosphereVisit />

      <AnimatePresence>
        {lightboxKey && (
          <PhotoLightbox
            asset={site.photos[lightboxKey]}
            onClose={closeLightbox}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

export function Courts() {
  return (
    <div className="courts-page">
      <section className="courts-hero">
        <div className="courts-hero-copy">
          <p className="courts-eyebrow">atCOURT BADMINTON · KONDAPUR</p>
          <h1>
            MAKE YOUR <br />
            <span>NEXT MOVE.</span>
          </h1>
          <p>
            Athletic energy sharing one Kondapur address with One O 1 Coffee.
            Verified court specs, coaching details and booking access will be
            published once confirmed.
          </p>
          <a href="#booking" className="btn-volt">
            <span>Plan your game</span>
            <Arrow />
          </a>
        </div>
        <div className="courts-hero-visual">
          <CourtBlueprint />
        </div>
      </section>

      <section className="courts-specs">
        <div className="courts-specs-grid">
          <div className="spec-item">
            <span>01 / COURTS</span>
            <strong>TBD</strong>
          </div>
          <div className="spec-item">
            <span>02 / SURFACE</span>
            <strong>PENDING</strong>
          </div>
          <div className="spec-item">
            <span>03 / BOOKING</span>
            <strong>SOON</strong>
          </div>
          <div className="spec-item">
            <span>04 / LOCATION</span>
            <strong>KONDAPUR, HYD</strong>
          </div>
        </div>
      </section>

      <section className="courts-pillars" aria-label="Club narrative">
        {site.courts.details.map((d, i) => (
          <div key={d.title} className="pillar-card">
            <span className="pillar-num">{String(i + 1).padStart(2, "0")}</span>
            <h2>{d.title}</h2>
            <p>{d.description}</p>
            <div className="pillar-foot">
              <span className="pillar-badge">Details coming soon</span>
              {d.note && <span className="pillar-note">{d.note}</span>}
            </div>
          </div>
        ))}
      </section>

      <section id="booking" className="courts-booking">
        <TiltCard className="digital-pass" maxTilt={8}>
          <div className="pass-top">
            <strong>atCOURT</strong>
            <span>CONCEPT PASS · 00</span>
          </div>
          <div className="pass-mid">
            <h2>Ready to rally?</h2>
            <p>
              Online reservations are disabled while the official booking link
              awaits confirmation.
            </p>
          </div>
          <div className="pass-actions">
            {site.courts.bookingUrl ? (
              <a
                href={site.courts.bookingUrl}
                className="btn-volt"
                target="_blank"
                rel="noreferrer"
              >
                Open booking provider <Arrow />
              </a>
            ) : (
              <button type="button" className="btn-volt" disabled>
                Booking link coming soon <Arrow />
              </button>
            )}
            <a
              href={site.brands.courts.instagram}
              className="pass-ig"
              target="_blank"
              rel="noopener noreferrer"
            >
              <InstagramIcon />
              <span>{site.brands.courts.handle}</span>
              <Arrow />
            </a>
          </div>
        </TiltCard>
      </section>

      <AtmosphereVisit />
    </div>
  );
}
