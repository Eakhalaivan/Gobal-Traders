import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useInView,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowUp } from "lucide-react";
import { smoothScrollTo } from "../../utils/scrollToSection";

const LUXURY_EASE = [0.22, 1, 0.36, 1];

/**
 * Top golden scroll progress bar + smooth floating Scroll-to-Top button.
 */
export function ScrollProgressBar() {
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 26,
    restDelta: 0.001,
  });

  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 560);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleTopClick = () => {
    smoothScrollTo(0, { immediate: Boolean(prefersReducedMotion) });
  };

  return (
    <>
      <motion.div
        aria-hidden="true"
        style={{ scaleX: prefersReducedMotion ? scrollYProgress : scaleX }}
        className="pointer-events-none fixed inset-x-0 top-20 z-50 h-[2.5px] origin-left bg-gradient-to-r from-[#244B80] via-[#D6A84F] to-[#38BDF8] shadow-[0_0_12px_rgba(214,168,79,0.55)]"
      />

      <AnimatePresence>
        {showTop && (
          <motion.button
            type="button"
            aria-label="Scroll back to top"
            onClick={handleTopClick}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18, scale: 0.85 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 14, scale: 0.85 }}
            whileHover={prefersReducedMotion ? undefined : { y: -3, scale: 1.06 }}
            whileTap={prefersReducedMotion ? undefined : { scale: 0.94 }}
            transition={{ duration: 0.25, ease: LUXURY_EASE }}
            className="fixed bottom-6 right-6 z-40 flex h-12 w-12 cursor-pointer items-center justify-center rounded-full border border-[#D6A84F]/60 bg-[#101C35]/95 text-[#D6A84F] shadow-2xl shadow-[#091122]/45 backdrop-blur-md transition hover:bg-[#D6A84F] hover:text-[#101C35]"
          >
            <ArrowUp size={20} aria-hidden="true" />
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
}

/**
 * Masked editorial headline & eyebrow reveal with subtle gold accent rule animation.
 */
export function AnimatedHeading({
  eyebrow,
  title,
  accent,
  subtitle,
  align = "left",
  theme = "light",
  className = "",
}) {
  const prefersReducedMotion = useReducedMotion();
  const headingRef = useRef(null);
  const isInView = useInView(headingRef, { once: true, amount: 0.1 });
  const shouldShow = prefersReducedMotion || isInView;
  const isCentered = align === "center";
  const isDark = theme === "dark";

  return (
    <div
      ref={headingRef}
      className={`${isCentered ? "mx-auto text-center" : ""} ${className}`}
    >
      {eyebrow && (
        <motion.p
          initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
          animate={shouldShow ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
          transition={{ duration: 0.45, ease: LUXURY_EASE }}
          className={`inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.3em] ${
            isDark ? "text-[#D6A84F]" : "text-[#244B80]"
          }`}
        >
          {eyebrow}
        </motion.p>
      )}

      <div className="overflow-hidden">
        <motion.h2
          initial={prefersReducedMotion ? false : { y: 28, opacity: 0 }}
          animate={shouldShow ? { y: 0, opacity: 1 } : { y: 28, opacity: 0 }}
          transition={{ duration: 0.6, delay: 0.05, ease: LUXURY_EASE }}
          className={`font-editorial mt-3 text-3xl font-bold leading-tight sm:text-5xl ${
            isDark ? "text-white" : "text-[#101C35]"
          }`}
        >
          {title}{" "}
          {accent && <span className="text-[#D6A84F]">{accent}</span>}
        </motion.h2>
      </div>

      <motion.span
        aria-hidden="true"
        initial={prefersReducedMotion ? false : { scaleX: 0 }}
        animate={shouldShow ? { scaleX: 1 } : { scaleX: 0 }}
        transition={{ duration: 0.65, delay: 0.12, ease: LUXURY_EASE }}
        className={`mt-4 block h-[2px] w-16 rounded-full bg-gradient-to-r from-[#D6A84F] to-[#244B80] ${
          isCentered ? "mx-auto origin-center" : "origin-left"
        }`}
      />

      {subtitle && (
        <motion.p
          initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
          animate={shouldShow ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
          transition={{ duration: 0.5, delay: 0.14, ease: LUXURY_EASE }}
          className={`mt-4 text-base leading-relaxed ${
            isDark ? "text-slate-300" : "text-slate-600"
          } ${isCentered ? "mx-auto max-w-2xl" : "max-w-2xl"}`}
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  );
}

/**
 * Staggered scroll-triggered reveal wrapper for content blocks.
 */
export function RevealBlock({
  children,
  delay = 0,
  y = 24,
  x = 0,
  className = "",
}) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      initial={prefersReducedMotion ? false : { opacity: 0, y, x }}
      whileInView={{ opacity: 1, y: 0, x: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.55, delay, ease: LUXURY_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Parallax container with cinematic curtain wipe reveal on first view.
 */
export function ParallaxMedia({
  src,
  alt,
  className = "",
  imgClassName = "",
  range = 22,
  loading = "lazy",
}) {
  const prefersReducedMotion = useReducedMotion();
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [-range, range]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [1.08, 1.03, 1.0]);

  return (
    <div ref={containerRef} className={`relative overflow-hidden ${className}`}>
      <motion.div
        initial={
          prefersReducedMotion
            ? false
            : { clipPath: "inset(14% 0% 14% 0%)", opacity: 0 }
        }
        whileInView={{ clipPath: "inset(0% 0% 0% 0%)", opacity: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.8, ease: LUXURY_EASE }}
        className="h-full w-full"
      >
        <motion.img
          style={prefersReducedMotion ? undefined : { y, scale }}
          src={src}
          alt={alt}
          loading={loading}
          className={`h-full w-full object-cover ${imgClassName}`}
        />
      </motion.div>
    </div>
  );
}

/**
 * Interactive 3D perspective card tilt with subtle pointer-tracked gold highlight sheen.
 */
export function TiltCard3D({ children, className = "", glowColor = "rgba(214, 168, 79, 0.14)" }) {
  const prefersReducedMotion = useReducedMotion();
  const cardRef = useRef(null);
  const rotX = useMotionValue(0);
  const rotY = useMotionValue(0);
  const glowX = useMotionValue(50);
  const glowY = useMotionValue(50);

  const springX = useSpring(rotX, { stiffness: 220, damping: 20 });
  const springY = useSpring(rotY, { stiffness: 220, damping: 20 });
  const radialBg = useMotionTemplate`radial-gradient(320px circle at ${glowX}% ${glowY}%, ${glowColor}, transparent 70%)`;

  const [canHover, setCanHover] = useState(
    () =>
      typeof window !== "undefined" &&
      window.matchMedia("(hover: hover) and (pointer: fine)").matches &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );

  useEffect(() => {
    if (typeof window === "undefined") return;
    const hoverMq = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reduceMq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setCanHover(hoverMq.matches && !reduceMq.matches);
    hoverMq.addEventListener("change", sync);
    reduceMq.addEventListener("change", sync);
    return () => {
      hoverMq.removeEventListener("change", sync);
      reduceMq.removeEventListener("change", sync);
    };
  }, []);

  const handleMouseMove = (e) => {
    if (!canHover || prefersReducedMotion || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    rotX.set((0.5 - py) * 6);
    rotY.set((px - 0.5) * 6);
    glowX.set(px * 100);
    glowY.set(py * 100);
  };

  const handleMouseLeave = () => {
    rotX.set(0);
    rotY.set(0);
    glowX.set(50);
    glowY.set(50);
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={
        canHover && !prefersReducedMotion
          ? {
              transformPerspective: 950,
              rotateX: springX,
              rotateY: springY,
            }
          : undefined
      }
      className={`group relative overflow-hidden ${className}`}
    >
      {canHover && !prefersReducedMotion && (
        <motion.div
          aria-hidden="true"
          style={{ background: radialBg }}
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        />
      )}
      <div className="relative z-10 h-full">{children}</div>
    </motion.div>
  );
}

const DEFAULT_MOTES = [
  { id: 1, left: "9%", top: "20%", size: 4, delay: 0.1 },
  { id: 2, left: "22%", top: "74%", size: 5, delay: 1.0 },
  { id: 3, left: "38%", top: "14%", size: 3, delay: 0.6 },
  { id: 4, left: "58%", top: "82%", size: 4, delay: 1.4 },
  { id: 5, left: "74%", top: "24%", size: 5, delay: 0.4 },
  { id: 6, left: "90%", top: "64%", size: 4, delay: 1.2 },
];

/**
 * Lightweight ambient floating particles layer for dark or textured corporate sections.
 */
export function FloatingMotes({ tone = "gold", className = "" }) {
  const prefersReducedMotion = useReducedMotion();
  const dotClass =
    tone === "blue"
      ? "bg-[#38BDF8]/45"
      : tone === "navy"
        ? "bg-[#244B80]/25"
        : "bg-[#D6A84F]/55";

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      {DEFAULT_MOTES.map((m) => (
        <motion.span
          key={m.id}
          style={{ left: m.left, top: m.top, width: m.size, height: m.size }}
          animate={
            prefersReducedMotion
              ? undefined
              : { y: [0, -16, 0], opacity: [0.22, 0.72, 0.22] }
          }
          transition={{
            duration: 5.2 + m.delay,
            repeat: Infinity,
            delay: m.delay,
            ease: "easeInOut",
          }}
          className={`absolute rounded-full ${dotClass}`}
        />
      ))}
    </div>
  );
}

/**
 * Animated SVG global logistics meridian route lines.
 */
export function GlowingRouteLines({ className = "", opacityClass = "opacity-25" }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1440 320"
      fill="none"
      preserveAspectRatio="xMidYMid slice"
      className={`pointer-events-none absolute inset-0 h-full w-full ${opacityClass} ${className}`}
    >
      <path
        d="M-60 250 C 240 120, 560 280, 920 120 S 1280 90, 1500 40"
        stroke="#D6A84F"
        strokeWidth="1.4"
        strokeDasharray="10 12"
        className="animate-route-dash"
      />
      <path
        d="M40 300 C 380 180, 740 240, 1120 130 S 1360 150, 1500 80"
        stroke="#38BDF8"
        strokeWidth="1.2"
        strokeDasharray="8 14"
        className="animate-route-dash"
      />
      <circle cx="290" cy="184" r="4" fill="#D6A84F" />
      <circle cx="920" cy="120" r="4.5" fill="#38BDF8" />
    </svg>
  );
}
