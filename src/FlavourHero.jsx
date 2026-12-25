import React, { useCallback, useEffect, useId, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { useReducedMotion } from "motion/react";
import { site } from "./content";
import { buildLiquidClipPath, viscousEase } from "./liquid";
import { useCart } from "./cart";

const AUTOPLAY_MS = 6200;
const TRANSITION_MS = 940;

// Subtle ambient floating droplets/motes kept in upper/outer studio space (clear of copy).
const MOTES = [
  { x: 14, y: 20, size: 11, depth: 1.4, phase: 0.0, kind: "pill" },
  { x: 85, y: 19, size: 9, depth: 1.2, phase: 1.2, kind: "dot" },
  { x: 24, y: 42, size: 8, depth: 1.1, phase: 2.1, kind: "dot" },
  { x: 77, y: 54, size: 11, depth: 1.3, phase: 0.7, kind: "pill" },
  { x: 31, y: 16, size: 6, depth: 0.9, phase: 3.1, kind: "dot" },
  { x: 69, y: 28, size: 7, depth: 1.0, phase: 1.9, kind: "dot" },
];

function FlavourScene({
  drink,
  isIncoming = false,
  pointer = { x: 0, y: 0 },
  animProgress = 1,
  reduced = false,
  active = false,
  onAdd,
  justAdded,
}) {
  // Subtle eased offsets during transition Phase B–D
  const drinkScale = isIncoming
    ? 0.91 + 0.09 * viscousEase(Math.min(1, animProgress * 1.12))
    : 1;
  const drinkShiftY = isIncoming
    ? (1 - viscousEase(Math.min(1, animProgress * 1.08))) * 28
    : 0;
  const wordShiftX = isIncoming
    ? (1 - viscousEase(Math.min(1, animProgress * 1.05))) * 34
    : 0;
  const textOpacity = isIncoming
    ? Math.max(0, Math.min(1, (animProgress - 0.34) / 0.42))
    : 1;
  const textShiftY = isIncoming
    ? (1 - Math.max(0, Math.min(1, (animProgress - 0.34) / 0.42))) * 16
    : 0;

  return (
    <div
      className={`flavour-scene ${active ? "is-active" : ""}`}
      style={{
        background: drink.bgGradient,
        color: drink.fgColor,
        "--flavour-bg": drink.bg,
        "--flavour-type": drink.typeColor,
        "--flavour-fg": drink.fgColor,
        "--flavour-muted": drink.mutedColor,
        "--flavour-cta-bg": drink.ctaBg,
        "--flavour-cta-fg": drink.ctaFg,
        "--flavour-badge": drink.accentBadge,
      }}
    >
      {/* Subtle studio light halo directly behind the glass */}
      <div className="flavour-halo" aria-hidden="true" />

      {/* Oversized heavyweight condensed typography BEHIND the beverage */}
      <div
        className="flavour-word-wrap"
        aria-hidden="true"
        style={{
          transform: reduced
            ? "none"
            : `translate3d(${pointer.x * -5 + wordShiftX}px, ${pointer.y * -4}px, 0)`,
        }}
      >
        <span className="flavour-display-word">{drink.displayWord}</span>
      </div>

      {/* Subtle ambient depth motes (pure soft droplets, no cartoon icons) */}
      {!reduced && (
        <div className="flavour-motes" aria-hidden="true">
          {MOTES.map((m, idx) => (
            <span
              key={idx}
              className={`flavour-mote flavour-mote--${m.kind}`}
              style={{
                left: `${m.x}%`,
                top: `${m.y}%`,
                width: `${m.size}px`,
                height: `${m.kind === "pill" ? m.size * 1.45 : m.size}px`,
                background: idx % 2 === 0 ? drink.moteColor : drink.moteColorAlt,
                animationDuration: `${drink.floatDuration + idx * 0.55}s`,
                animationDelay: `${-m.phase}s`,
                transform: `translate3d(${pointer.x * 14 * m.depth}px, ${pointer.y * 12 * m.depth}px, 0)`,
              }}
            />
          ))}
        </div>
      )}

      {/* Centered photorealistic beverage glass (transparent RGBA WebP) */}
      <div
        className="flavour-beverage-stage"
        style={{
          transform: reduced
            ? "none"
            : `translate3d(${pointer.x * 10}px, ${pointer.y * 8 + drinkShiftY}px, 0) scale(${drinkScale})`,
        }}
      >
        <div
          className={`flavour-beverage-float ${!reduced && active ? "is-floating" : ""}`}
          style={{ animationDuration: `${drink.floatDuration}s` }}
        >
          <img
            src={drink.image}
            alt={drink.alt}
            width={drink.imageWidth}
            height={drink.imageHeight}
            fetchPriority={drink.id === "iced-vanilla-latte" ? "high" : "auto"}
            decoding="async"
            draggable="false"
          />
          <div className="flavour-contact-shadow" aria-hidden="true" />
        </div>
      </div>

      {/* Foreground HUD: Lower-left product info & Lower-right price + ordering CTA */}
      <div
        className="flavour-hud"
        style={{
          opacity: textOpacity,
          transform: reduced ? "none" : `translate3d(0, ${textShiftY}px, 0)`,
        }}
      >
        <div className="flavour-info-left">
          <div className="flavour-tags">
            <span className="flavour-pill">{drink.category}</span>
            {drink.bestseller && (
              <span className="flavour-pill flavour-pill--bestseller">
                Bestseller
              </span>
            )}
          </div>
          <p className="flavour-title">{drink.name}</p>
          <p className="flavour-desc">{drink.description}</p>
          <span className="flavour-concept-note">
            Illustrative studio concept · Not actual product photo
          </span>
        </div>

        <div className="flavour-order-right">
          <div className="flavour-price-block">
            <span className="flavour-price-label">Sample price</span>
            <span className="flavour-price">{drink.price}</span>
          </div>
          <div className="flavour-order-actions">
            <button
              type="button"
              className="flavour-cta"
              onClick={() => onAdd(drink)}
            >
              <span>{justAdded ? "Added ✓" : "Add to bag"}</span>
              <span aria-hidden="true">{justAdded ? "" : "+"}</span>
            </button>
            <Link to="/coffee#menu" className="flavour-menu-link">
              Full menu <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export function FlavourHero({ onFlavourChange }) {
  const drinks = site.featuredDrinks;
  const reduced = useReducedMotion();
  const { addItem, open: bagOpen } = useCart();
  const rawClipId = useId().replace(/:/g, "");
  const clipId = `liquid-clip-${rawClipId}`;

  const [currentIdx, setCurrentIdx] = useState(0);
  const [incomingIdx, setIncomingIdx] = useState(null);
  const [direction, setDirection] = useState(1);
  const [progress, setProgress] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [addedId, setAddedId] = useState(null);
  const [inView, setInView] = useState(true);
  const [tabHidden, setTabHidden] = useState(false);
  const [pointer, setPointer] = useState({ x: 0, y: 0 });

  const heroRef = useRef(null);
  const rafRef = useRef(null);
  const animStartRef = useRef(0);
  const swipeStartRef = useRef(null);
  const pointerTargetRef = useRef({ x: 0, y: 0 });
  const pointerCurRef = useRef({ x: 0, y: 0 });
  const pointerRafRef = useRef(null);

  const activeDrink = drinks[incomingIdx ?? currentIdx];

  // Inform parent/header theme color about current flavour
  useEffect(() => {
    onFlavourChange?.(activeDrink);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.content = activeDrink.bg;
  }, [activeDrink, onFlavourChange]);

  // Preload & decode all featured drink WebPs upfront so zero flashes happen mid-wave
  useEffect(() => {
    drinks.forEach((d) => {
      const img = new Image();
      img.src = d.image;
      if (typeof img.decode === "function") img.decode().catch(() => {});
    });
  }, [drinks]);

  // Pause ambient motion when hero scrolls out of view or tab is hidden
  useEffect(() => {
    const el = heroRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return undefined;
    const obs = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.05 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    const onVis = () => setTabHidden(document.hidden);
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, []);

  // Single interpolated RAF loop for subtle desktop pointer parallax
  useEffect(() => {
    if (reduced || !inView || tabHidden) {
      setPointer({ x: 0, y: 0 });
      return undefined;
    }
    const tick = () => {
      const cur = pointerCurRef.current;
      const tgt = pointerTargetRef.current;
      const dx = tgt.x - cur.x;
      const dy = tgt.y - cur.y;
      if (Math.abs(dx) > 0.002 || Math.abs(dy) > 0.002) {
        cur.x += dx * 0.08;
        cur.y += dy * 0.08;
        setPointer({ x: cur.x, y: cur.y });
      }
      pointerRafRef.current = window.requestAnimationFrame(tick);
    };
    pointerRafRef.current = window.requestAnimationFrame(tick);
    return () => {
      if (pointerRafRef.current)
        window.cancelAnimationFrame(pointerRafRef.current);
    };
  }, [reduced, inView, tabHidden]);

  const cancelAnim = useCallback(() => {
    if (rafRef.current) {
      window.cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
  }, []);

  useEffect(() => () => cancelAnim(), [cancelAnim]);

  const goTo = useCallback(
    (targetIdx, forcedDir) => {
      const next = (targetIdx + drinks.length) % drinks.length;
      const baseIdx = incomingIdx !== null ? incomingIdx : currentIdx;
      if (next === baseIdx) return;

      cancelAnim();

      // Safe rapid-click handling: snap current base to latest visible drink
      if (incomingIdx !== null) {
        setCurrentIdx(incomingIdx);
      }

      if (reduced) {
        setCurrentIdx(next);
        setIncomingIdx(null);
        setProgress(0);
        return;
      }

      const dir = forcedDir ?? (next > baseIdx ? 1 : -1);
      setDirection(dir);
      setIncomingIdx(next);
      setProgress(0);
      animStartRef.current = performance.now();

      const step = (now) => {
        const elapsed = now - animStartRef.current;
        const raw = Math.min(1, elapsed / TRANSITION_MS);
        const eased = viscousEase(raw);
        setProgress(eased);
        if (raw < 1) {
          rafRef.current = window.requestAnimationFrame(step);
        } else {
          setCurrentIdx(next);
          setIncomingIdx(null);
          setProgress(0);
          rafRef.current = null;
        }
      };

      rafRef.current = window.requestAnimationFrame(step);
    },
    [cancelAnim, currentIdx, drinks.length, incomingIdx, reduced],
  );

  // Auto-progression (paused on hover, focus, bag open, reduced motion, hidden tab)
  useEffect(() => {
    if (reduced || isPaused || isHovered || bagOpen || tabHidden || !inView)
      return undefined;
    const id = window.setInterval(() => {
      goTo(currentIdx + 1, 1);
    }, AUTOPLAY_MS);
    return () => window.clearInterval(id);
  }, [reduced, isPaused, isHovered, bagOpen, tabHidden, inView, currentIdx, goTo]);

  const handleAdd = (drink) => {
    addItem(drink);
    setAddedId(drink.id);
    window.setTimeout(() => {
      setAddedId((prev) => (prev === drink.id ? null : prev));
    }, 1400);
  };

  const handlePointerMove = (event) => {
    if (reduced || event.pointerType === "touch") return;
    const rect = heroRef.current?.getBoundingClientRect();
    if (!rect) return;
    pointerTargetRef.current = {
      x: ((event.clientX - rect.left) / rect.width - 0.5) * 2,
      y: ((event.clientY - rect.top) / rect.height - 0.5) * 2,
    };
  };

  const handleKeyDown = (event) => {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      goTo((incomingIdx ?? currentIdx) + 1, 1);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      goTo((incomingIdx ?? currentIdx) - 1, -1);
    }
  };

  const handleTouchStart = (event) => {
    swipeStartRef.current = event.touches[0].clientX;
  };

  const handleTouchEnd = (event) => {
    if (swipeStartRef.current === null) return;
    const delta = event.changedTouches[0].clientX - swipeStartRef.current;
    swipeStartRef.current = null;
    if (Math.abs(delta) > 48) {
      goTo((incomingIdx ?? currentIdx) + (delta < 0 ? 1 : -1), delta < 0 ? 1 : -1);
    }
  };

  const incomingDrink = incomingIdx !== null ? drinks[incomingIdx] : null;
  const liquidPaths =
    incomingDrink !== null
      ? buildLiquidClipPath(progress, direction, incomingIdx)
      : null;

  return (
    <section
      ref={heroRef}
      className={`flavour-hero ${!inView || tabHidden ? "is-idle" : ""}`}
      style={{ background: activeDrink.bg, color: activeDrink.fgColor }}
      aria-label="Featured One O 1 Coffee beverages"
      aria-roledescription="carousel"
      tabIndex="0"
      onKeyDown={handleKeyDown}
      onPointerMove={handlePointerMove}
      onPointerEnter={() => setIsHovered(true)}
      onPointerLeave={() => {
        setIsHovered(false);
        pointerTargetRef.current = { x: 0, y: 0 };
      }}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {/* Shared SVG clipPath & glossy liquid edge overlay */}
      {incomingDrink && liquidPaths && (
        <svg
          className="liquid-svg-defs"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <defs>
            <clipPath id={clipId} clipPathUnits="objectBoundingBox">
              <path
                d={liquidPaths.fillD}
                transform="scale(0.01 0.01)"
              />
            </clipPath>
          </defs>
        </svg>
      )}

      {/* Outgoing / Active base flavour scene */}
      <FlavourScene
        drink={drinks[currentIdx]}
        pointer={pointer}
        reduced={reduced}
        active={incomingIdx === null}
        onAdd={handleAdd}
        justAdded={addedId === drinks[currentIdx].id}
      />

      {/* Incoming flavour revealed smoothly through the organic multi-peak SVG liquid wave */}
      {incomingDrink && liquidPaths && (
        <>
          <div
            className="flavour-incoming-layer"
            style={{ clipPath: `url(#${clipId})`, WebkitClipPath: `url(#${clipId})` }}
          >
            <FlavourScene
              drink={incomingDrink}
              isIncoming
              animProgress={progress}
              pointer={pointer}
              reduced={reduced}
              active
              onAdd={handleAdd}
              justAdded={addedId === incomingDrink.id}
            />
          </div>

          {/* Glossy thick liquid highlight lip traveling along the exact moving boundary */}
          <svg
            className="liquid-wave-gloss"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              d={liquidPaths.edgeD}
              fill="none"
              stroke={incomingDrink.liquidColor}
              strokeWidth="4.2"
              strokeLinecap="round"
            />
            <path
              d={liquidPaths.edgeD}
              fill="none"
              stroke={incomingDrink.liquidHighlight}
              strokeWidth="2.0"
              strokeLinecap="round"
              opacity="0.88"
            />
            <path
              d={liquidPaths.edgeD}
              fill="none"
              stroke={incomingDrink.liquidRim}
              strokeWidth="0.65"
              strokeLinecap="round"
              opacity="0.92"
            />
          </svg>
        </>
      )}

      {/* Persistent Destination Headline (preserves exact H1 across liquid transitions) */}
      <div
        className="flavour-headline-bar"
        style={{ color: activeDrink.fgColor }}
      >
        <h1 className="flavour-site-headline">{site.home.headline}</h1>
      </div>

      {/* Discreet Flavour Controls & Pagination */}
      <div className="flavour-controls">
        <button
          type="button"
          className="flavour-nav-btn"
          aria-label="Previous flavour"
          onClick={() => goTo((incomingIdx ?? currentIdx) - 1, -1)}
        >
          ←
        </button>

        <div
          className="flavour-pagination"
          role="tablist"
          aria-label="Select featured beverage"
        >
          {drinks.map((drink, idx) => {
            const isCurrent = (incomingIdx ?? currentIdx) === idx;
            return (
              <button
                key={drink.id}
                type="button"
                role="tab"
                aria-selected={isCurrent}
                aria-label={`${drink.name} (${drink.price})`}
                className={`flavour-dot ${isCurrent ? "is-active" : ""}`}
                onClick={() =>
                  goTo(idx, idx > (incomingIdx ?? currentIdx) ? 1 : -1)
                }
              >
                <span className="flavour-dot-bar" />
                <span className="flavour-dot-name">{drink.displayWord}</span>
              </button>
            );
          })}
        </div>

        <button
          type="button"
          className="flavour-nav-btn"
          aria-label="Next flavour"
          onClick={() => goTo((incomingIdx ?? currentIdx) + 1, 1)}
        >
          →
        </button>

        {!reduced && (
          <button
            type="button"
            className="flavour-pause-btn"
            aria-label={
              isPaused ? "Resume automatic rotation" : "Pause automatic rotation"
            }
            aria-pressed={isPaused}
            onClick={() => setIsPaused((p) => !p)}
          >
            {isPaused ? "Play" : "Pause"}
          </button>
        )}
      </div>
    </section>
  );
}
