import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";
import { ArrowRight } from "lucide-react";

const MotionLink = motion.create(Link);

const VARIANT_CLASSES = {
  gold: "bg-[#D6A84F] text-[#101C35] hover:bg-[#E4C076] shadow-lg shadow-[#D6A84F]/25 hover:shadow-xl hover:shadow-[#D6A84F]/40",
  navy: "bg-[#101C35] text-white hover:bg-[#244B80] shadow-lg shadow-[#101C35]/25 hover:shadow-xl hover:shadow-[#244B80]/35",
  royal: "bg-[#244B80] text-white hover:bg-[#1D3E6B] shadow-lg shadow-[#244B80]/30 hover:shadow-xl hover:shadow-[#244B80]/45",
  glass: "border border-white/25 bg-white/10 text-white backdrop-blur-md hover:border-[#D6A84F] hover:bg-white/18 hover:shadow-lg hover:shadow-[#D6A84F]/20",
  outlineDark: "border border-[#101C35]/25 bg-white text-[#101C35] hover:border-[#101C35] hover:bg-[#101C35] hover:text-white hover:shadow-lg",
};

/**
 * Interactive button/link with magnetic cursor tracking, expanding click ripple,
 * metallic sheen sweep, animated directional arrow, and spring lift/tap feedback.
 */
function MagneticButton({
  children,
  to,
  href,
  onClick,
  type = "button",
  variant = "gold",
  showArrow = true,
  className = "",
  disabled = false,
  ...rest
}) {
  const ref = useRef(null);
  const prefersReducedMotion = useReducedMotion();
  const [ripples, setRipples] = useState([]);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 300, damping: 20, mass: 0.4 });
  const springY = useSpring(y, { stiffness: 300, damping: 20, mass: 0.4 });

  const handlePointerMove = (e) => {
    if (prefersReducedMotion || disabled || e.pointerType === "touch") return;
    const node = ref.current;
    if (!node) return;
    const rect = node.getBoundingClientRect();
    const relX = (e.clientX - (rect.left + rect.width / 2)) * 0.22;
    const relY = (e.clientY - (rect.top + rect.height / 2)) * 0.22;
    x.set(relX);
    y.set(relY);
  };

  const resetPosition = () => {
    x.set(0);
    y.set(0);
  };

  const triggerRipple = (e) => {
    if (prefersReducedMotion || disabled) return;
    const node = ref.current;
    if (!node) return;
    const rect = node.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height) * 2.1;
    const rx = (e.clientX ? e.clientX - rect.left : rect.width / 2) - size / 2;
    const ry = (e.clientY ? e.clientY - rect.top : rect.height / 2) - size / 2;
    const id = Date.now() + Math.random();
    setRipples((prev) => [...prev.slice(-2), { id, x: rx, y: ry, size }]);
  };

  const handleClick = (e) => {
    triggerRipple(e);
    if (onClick) onClick(e);
  };

  const baseClass = `group relative inline-flex min-h-[46px] items-center justify-center gap-2.5 overflow-hidden rounded-xl px-6 py-3 text-sm font-semibold tracking-wide transition-all duration-300 cursor-pointer disabled:cursor-not-allowed disabled:opacity-60 ${
    VARIANT_CLASSES[variant] || VARIANT_CLASSES.gold
  } ${className}`;

  const content = (
    <>
      {/* Metallic Sheen Sweep */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full"
      />

      {/* Expanding Click Ripple */}
      <AnimatePresence>
        {ripples.map((r) => (
          <motion.span
            key={r.id}
            aria-hidden="true"
            initial={{ scale: 0, opacity: 0.45 }}
            animate={{ scale: 1, opacity: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            onAnimationComplete={() =>
              setRipples((prev) => prev.filter((item) => item.id !== r.id))
            }
            style={{
              left: r.x,
              top: r.y,
              width: r.size,
              height: r.size,
            }}
            className="pointer-events-none absolute rounded-full bg-white/40"
          />
        ))}
      </AnimatePresence>

      <span className="relative z-10 inline-flex items-center gap-2">
        <span>{children}</span>
        {showArrow && (
          <ArrowRight
            size={16}
            aria-hidden="true"
            className="transition-transform duration-300 ease-out group-hover:translate-x-1.5"
          />
        )}
      </span>
    </>
  );

  const motionProps = {
    ref,
    style: prefersReducedMotion ? undefined : { x: springX, y: springY },
    whileHover: prefersReducedMotion || disabled ? undefined : { y: -2 },
    whileTap: prefersReducedMotion || disabled ? undefined : { scale: 0.96 },
    transition: { type: "spring", stiffness: 420, damping: 24 },
    onPointerMove: handlePointerMove,
    onPointerLeave: resetPosition,
    className: baseClass,
  };

  if (to) {
    return (
      <MotionLink to={to} onClick={handleClick} {...motionProps} {...rest}>
        {content}
      </MotionLink>
    );
  }

  if (href) {
    return (
      <motion.a href={href} onClick={handleClick} {...motionProps} {...rest}>
        {content}
      </motion.a>
    );
  }

  return (
    <motion.button
      type={type}
      disabled={disabled}
      onClick={handleClick}
      {...motionProps}
      {...rest}
    >
      {content}
    </motion.button>
  );
}

export default MagneticButton;
