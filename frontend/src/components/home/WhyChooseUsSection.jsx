import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { AnimatedHeading } from "../common/MotionPrimitives";

const METRICS = [
  { target: 45, suffix: "+", label: "Trading Nations" },
  { target: 1200, suffix: "+", label: "Verified Manufacturers" },
  { target: 99, suffix: "%", label: "Customs Compliance Rate" },
  { target: 24, suffix: "/7", label: "Dedicated Trade Support" },
];

function AnimatedStat({ target, suffix, label, shouldAnimate }) {
  const [count, setCount] = useState(shouldAnimate ? 0 : target);
  const elRef = useRef(null);

  useEffect(() => {
    if (!shouldAnimate) return;

    const node = elRef.current;
    if (!node) return;
    let started = false;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started) {
          started = true;
          const obj = { val: 0 };
          gsap.to(obj, {
            val: target,
            duration: 1.4,
            ease: "power2.out",
            onUpdate: () => setCount(Math.round(obj.val)),
          });
          observer.disconnect();
        }
      },
      { threshold: 0.35 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [target, shouldAnimate]);

  return (
    <div
      ref={elRef}
      className="card-sheen rounded-2xl border border-[#D6A84F]/25 bg-[#101C35] p-6 text-center text-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:border-[#D6A84F]/70 hover:shadow-xl"
    >
      <p className="font-editorial text-3xl font-bold text-[#D6A84F] sm:text-5xl">
        {count.toLocaleString("en-US")}
        {suffix}
      </p>
      <p className="mt-2 text-xs font-semibold uppercase tracking-[0.2em] text-slate-300">
        {label}
      </p>
    </div>
  );
}

function WhyChooseUsSection() {
  const [canAnimate] = useState(
    () =>
      typeof window === "undefined" ||
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );

  return (
    <section
      id="why-choose-us"
      className="scroll-mt-20 bg-white px-6 py-24 text-[#172033]"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-3xl">
          <AnimatedHeading
            align="center"
            eyebrow="The GlobalTrade Advantage"
            title="Why Global Enterprises"
            accent="Choose Us"
            subtitle="Institutional trade compliance combined with responsive human coordination across every import and export shipment."
          />
        </div>

        {/* Animated Key Numbers */}
        <div className="mt-12 grid grid-cols-2 gap-5 lg:grid-cols-4">
          {METRICS.map((item) => (
            <AnimatedStat
              key={item.label}
              target={item.target}
              suffix={item.suffix}
              label={item.label}
              shouldAnimate={canAnimate}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default WhyChooseUsSection;
