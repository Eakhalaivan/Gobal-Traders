import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  BadgeDollarSign,
  Globe2,
  Headphones,
  Scale,
  ShieldCheck,
  Truck,
} from "lucide-react";

import { AnimatedHeading, TiltCard3D } from "../common/MotionPrimitives";

gsap.registerPlugin(ScrollTrigger);

const METRICS = [
  { target: 45, suffix: "+", label: "Trading Nations" },
  { target: 1200, suffix: "+", label: "Verified Manufacturers" },
  { target: 99, suffix: "%", label: "Customs Compliance Rate" },
  { target: 24, suffix: "/7", label: "Dedicated Trade Support" },
];

const PILLARS = [
  {
    icon: Globe2,
    title: "Trusted Global Network",
    description:
      "Pre-vetted suppliers, chambers of commerce, and port agents vetted across Asia, Europe, MENA, and the Americas.",
  },
  {
    icon: ShieldCheck,
    title: "Quality Assurance",
    description:
      "Multi-stage laboratory testing, factory compliance audits, and SGS/ISO-aligned pre-shipment inspections.",
  },
  {
    icon: Scale,
    title: "Transparent Transactions",
    description:
      "Clear Incoterms (FOB, CIF, DDP), documented LC/escrow settlement pathways, and zero hidden brokerage surcharges.",
  },
  {
    icon: Truck,
    title: "Reliable Logistics",
    description:
      "Contracted Tier-1 ocean carriers and express air cargo allotments ensuring priority space even in peak seasons.",
  },
  {
    icon: BadgeDollarSign,
    title: "Competitive Pricing",
    description:
      "Direct factory negotiation and multi-supplier quotation benchmarking engineered to protect your gross margins.",
  },
  {
    icon: Headphones,
    title: "Professional Support",
    description:
      "Dedicated bilateral trade managers guiding documentation, HS duties, and milestone tracking end to end.",
  },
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
  const sectionRef = useRef(null);
  const [canAnimate] = useState(
    () => typeof window === "undefined" || !window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );

  useEffect(() => {
    if (!canAnimate || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from(".why-pillar-card", {
        y: 28,
        opacity: 0,
        duration: 0.6,
        stagger: 0.09,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [canAnimate]);

  return (
    <section
      id="why-choose-us"
      ref={sectionRef}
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

        {/* Six Core Differentiators */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <TiltCard3D
                key={pillar.title}
                className="why-pillar-card card-sheen rounded-2xl border border-slate-200 bg-[#F7F8FA] p-7 transition-all duration-300 hover:-translate-y-1.5 hover:border-[#D6A84F] hover:bg-white hover:shadow-xl"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#244B80] text-[#D6A84F] transition-transform duration-300 group-hover:scale-110 group-hover:bg-[#101C35]">
                  <Icon size={22} aria-hidden="true" />
                </div>
                <h3 className="mt-5 text-xl font-bold text-[#101C35]">
                  {pillar.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                  {pillar.description}
                </p>
              </TiltCard3D>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default WhyChooseUsSection;
