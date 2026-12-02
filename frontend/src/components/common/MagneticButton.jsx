import { useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { ArrowRight } from "lucide-react";

const MotionLink = motion.create(Link);

const VARIANT_CLASSES = {
  gold: "bg-[#D6A84F] text-[#101C35] hover:bg-[#E4C076] shadow-lg shadow-[#D6A84F]/20",
  navy: "bg-[#101C35] text-white hover:bg-[#244B80] shadow-lg shadow-[#101C35]/20",
  royal: "bg-[#244B80] text-white hover:bg-[#1D3E6B] shadow-lg shadow-[#244B80]/25",
  glass: "border border-white/25 bg-white/10 text-white backdrop-blur-md hover:border-[#D6A84F] hover:bg-white/15",
  outlineDark: "border border-[#101C35]/25 bg-white text-[#101C35] hover:border-[#101C35] hover:bg-[#101C35] hover:text-white",
};

/**
 * Interactive button/link with compositor-only magnetic cursor tracking,
 * animated directional arrow, gradient sheen, and press tactile feedback.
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
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 280, damping: 22, mass: 0.4 });
  const springY = useSpring(y, { stiffness: 280, damping: 22, mass: 0.4 });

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

  const baseClass = `group relative inline-flex min-h-[46px] items-center justify-center gap-2.5 overflow-hidden rounded-xl px-6 py-3 text-sm font-semibold tracking-wide transition-colors duration-300 cursor-pointer disabled:cursor-not-allowed disabled:opacity-60 ${
    VARIANT_CLASSES[variant] || VARIANT_CLASSES.gold
  } ${className}`;

  const content = (
    <>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover:translate-x-full"
      />
      <span className="relative z-10 inline-flex items-center gap-2">
        <span>{children}</span>
        {showArrow && (
          <ArrowRight
            size={16}
            aria-hidden="true"
            className="transition-transform duration-300 group-hover:translate-x-1"
          />
        )}
      </span>
    </>
  );

  const motionProps = {
    ref,
    style: prefersReducedMotion ? undefined : { x: springX, y: springY },
    whileTap: prefersReducedMotion ? undefined : { scale: 0.97 },
    onPointerMove: handlePointerMove,
    onPointerLeave: resetPosition,
    className: baseClass,
  };

  if (to) {
    return (
      <MotionLink to={to} onClick={onClick} {...motionProps} {...rest}>
        {content}
      </MotionLink>
    );
  }

  if (href) {
    return (
      <motion.a href={href} onClick={onClick} {...motionProps} {...rest}>
        {content}
      </motion.a>
    );
  }

  return (
    <motion.button
      type={type}
      disabled={disabled}
      onClick={onClick}
      {...motionProps}
      {...rest}
    >
      {content}
    </motion.button>
  );
}

export default MagneticButton;
