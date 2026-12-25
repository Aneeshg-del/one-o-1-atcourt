import React, {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import Lenis from "lenis";

const LenisContext = createContext(null);

export function useLenis() {
  return useContext(LenisContext);
}

/**
 * Provides buttery inertial scrolling via Lenis when motion is permitted.
 * Automatically disables under prefers-reduced-motion and cleans up safely.
 */
export function SmoothScrollProvider({ children }) {
  const reduced = useReducedMotion();
  const [lenis, setLenis] = useState(null);

  useEffect(() => {
    if (reduced || typeof window === "undefined") {
      setLenis(null);
      return undefined;
    }

    let instance;
    let rafId;
    try {
      instance = new Lenis({
        duration: 1.08,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
        touchMultiplier: 1.4,
      });
      setLenis(instance);

      const raf = (time) => {
        instance.raf(time);
        rafId = window.requestAnimationFrame(raf);
      };
      rafId = window.requestAnimationFrame(raf);
    } catch {
      setLenis(null);
    }

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      instance?.destroy();
      setLenis(null);
    };
  }, [reduced]);

  return (
    <LenisContext.Provider value={lenis}>{children}</LenisContext.Provider>
  );
}

/**
 * Fixed top scroll-progress hairline driven by spring-smoothed scroll progress.
 */
export function ScrollProgress({ isCourts = false }) {
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 34,
    restDelta: 0.001,
  });

  if (reduced) return null;

  return (
    <motion.div
      className={`scroll-progress ${isCourts ? "scroll-progress--courts" : ""}`}
      style={{ scaleX }}
      aria-hidden="true"
    />
  );
}

/**
 * Staggered word-by-word masked reveal for editorial display headlines.
 * Preserves the exact accessible heading text cleanly for screen readers & tests.
 */
export function SplitHeadline({
  as = "h1",
  lines,
  className = "",
  delay = 0.06,
}) {
  const reduced = useReducedMotion();
  const Tag = as;
  const fullText = lines
    .map((line) => line.map((seg) => seg.text).join(" "))
    .join(" ");
  let wordCounter = 0;

  return (
    <Tag className={`split-headline ${className}`} aria-label={fullText}>
      {lines.map((line, lineIdx) => (
        <span className="split-line" key={lineIdx} aria-hidden="true">
          {line.map((segment, segIdx) => {
            const index = wordCounter++;
            const inner = segment.em ? (
              <em className={segment.className || ""}>{segment.text}</em>
            ) : segment.className ? (
              <span className={segment.className}>{segment.text}</span>
            ) : (
              segment.text
            );

            return (
              <React.Fragment key={`${lineIdx}-${segIdx}`}>
                <span className="split-mask">
                  <motion.span
                    className="split-word"
                    initial={reduced ? false : { y: "108%", opacity: 0.01 }}
                    animate={{ y: "0%", opacity: 1 }}
                    transition={{
                      duration: 0.72,
                      delay: delay + index * 0.055,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                  >
                    {inner}
                  </motion.span>
                </span>
                {segIdx < line.length - 1 ? " " : null}
              </React.Fragment>
            );
          })}
          {lineIdx < lines.length - 1 ? " " : null}
        </span>
      ))}
    </Tag>
  );
}

/**
 * Subtle magnetic cursor pull wrapper for hero & showcase CTAs.
 * Stays completely still on touch devices or reduced-motion preference.
 */
export function MagneticWrap({ children, strength = 0.24, className = "" }) {
  const reduced = useReducedMotion();
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 260, damping: 18, mass: 0.35 });
  const springY = useSpring(y, { stiffness: 260, damping: 18, mass: 0.35 });

  const onMove = (event) => {
    if (reduced || event.pointerType === "touch") return;
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    const offsetX = (event.clientX - (rect.left + rect.width / 2)) * strength;
    const offsetY = (event.clientY - (rect.top + rect.height / 2)) * strength;
    x.set(offsetX);
    y.set(offsetY);
  };

  const onLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      className={`magnetic-wrap ${className}`}
      style={reduced ? undefined : { x: springX, y: springY }}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
    >
      {children}
    </motion.div>
  );
}

/**
 * Scroll-linked vertical parallax image frame using GPU transform only.
 */
export function ParallaxFrame({
  asset,
  className = "",
  speed = 46,
  priority = false,
  children,
}) {
  const reduced = useReducedMotion();
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [-speed, speed]);

  return (
    <figure ref={ref} className={`photo parallax-frame ${className}`}>
      <motion.img
        src={asset.src}
        alt={asset.alt}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
        width={asset.width}
        height={asset.height}
        style={reduced ? undefined : { y, scale: 1.12 }}
      />
      {asset.isReference && (
        <figcaption className="ref-stamp">
          REFERENCE PHOTO · NOT OUR VENUE
        </figcaption>
      )}
      {children}
    </figure>
  );
}

/**
 * Interactive 3D perspective tilt card with specular glare highlight.
 */
export function TiltCard({ children, className = "", maxTilt = 9 }) {
  const reduced = useReducedMotion();
  const ref = useRef(null);
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const gx = useMotionValue(50);
  const gy = useMotionValue(50);

  const rotateX = useSpring(rx, { stiffness: 210, damping: 22 });
  const rotateY = useSpring(ry, { stiffness: 210, damping: 22 });
  const glareBg = useTransform(
    [gx, gy],
    ([px, py]) =>
      `radial-gradient(circle at ${px}% ${py}%, rgba(255,255,255,0.34), transparent 58%)`,
  );

  const onMove = (event) => {
    if (reduced || event.pointerType === "touch") return;
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;
    ry.set((px - 0.5) * maxTilt * 2);
    rx.set((0.5 - py) * maxTilt * 2);
    gx.set(px * 100);
    gy.set(py * 100);
  };

  const onLeave = () => {
    rx.set(0);
    ry.set(0);
    gx.set(50);
    gy.set(50);
  };

  return (
    <div className="tilt-stage">
      <motion.div
        ref={ref}
        className={`tilt-card ${className}`}
        style={
          reduced
            ? undefined
            : { rotateX, rotateY, transformStyle: "preserve-3d" }
        }
        onPointerMove={onMove}
        onPointerLeave={onLeave}
      >
        {children}
        {!reduced && (
          <motion.span
            className="tilt-glare"
            style={{ background: glareBg }}
            aria-hidden="true"
          />
        )}
      </motion.div>
    </div>
  );
}

/**
 * Infinite GPU-accelerated kinetic marquee ribbon.
 * Pauses on hover and freezes cleanly under prefers-reduced-motion.
 */
export function Marquee({ items, tone = "dark", className = "" }) {
  const repeated = [...items, ...items, ...items, ...items];
  return (
    <div
      className={`marquee marquee--${tone} ${className}`}
      aria-hidden="true"
    >
      <div className="marquee-track">
        {repeated.map((text, idx) => (
          <span className="marquee-chunk" key={`${idx}-${text}`}>
            <span>{text}</span>
            <span className="marquee-star">✳</span>
          </span>
        ))}
      </div>
    </div>
  );
}
