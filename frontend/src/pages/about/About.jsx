import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  Award,
  Clock,
  Globe,
  Handshake,
  PackageCheck,
  ShieldCheck,
} from "lucide-react";
import Navbar from "../../components/navigation/Navbar";
import Footer from "../../components/navigation/Footer";
import BackButton from "../../components/common/Button";
import MagneticButton from "../../components/common/MagneticButton";
import {
  AnimatedHeading,
  FloatingMotes,
  ParallaxMedia,
  TiltCard3D,
} from "../../components/common/MotionPrimitives";

const STATS = [
  { target: 18, suffix: "+", label: "Years International Experience" },
  { target: 1200, suffix: "+", label: "Global Supplier Network" },
  { target: 99, suffix: ".4%", label: "Quality Assurance Pass Rate" },
  { target: 98, suffix: "%", label: "Customer Satisfaction" },
];

const CORE_PILLARS = [
  {
    icon: Globe,
    title: "Global Supplier Network",
    description:
      "Direct access to ISO-certified factories, tier-1 commodity producers, and regional wholesale hubs across 45+ nations.",
  },
  {
    icon: ShieldCheck,
    title: "Quality Assurance",
    description:
      "Pre-shipment AQL inspections, third-party lab testing, and photo-verified loading supervision prior to port dispatch.",
  },
  {
    icon: Handshake,
    title: "Customer Satisfaction",
    description:
      "Dedicated trade desk managers delivering clear documentation, milestone transparency, and long-term buyer retention.",
  },
  {
    icon: Award,
    title: "Trade Expertise",
    description:
      "Mastery over Incoterms 2020, HS tariff classification, preferential trade agreements, and international banking workflows.",
  },
];

function CountStat({ target, suffix, label, reduceMotion }) {
  const [value, setValue] = useState(reduceMotion ? target : 0);
  const ref = useRef(null);

  useEffect(() => {
    if (reduceMotion) return;
    const el = ref.current;
    if (!el) return;

    let frameId = 0;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        const start = performance.now();
        const duration = 1200;
        const tick = (now) => {
          const progress = Math.min(1, (now - start) / duration);
          const eased = 1 - Math.pow(1 - progress, 3);
          setValue(Math.round(target * eased));
          if (progress < 1) frameId = requestAnimationFrame(tick);
        };
        frameId = requestAnimationFrame(tick);
        observer.disconnect();
      },
      { threshold: 0.35 }
    );
    observer.observe(el);
    return () => {
      cancelAnimationFrame(frameId);
      observer.disconnect();
    };
  }, [target, reduceMotion]);

  return (
    <div ref={ref} className="rounded-2xl border border-white/10 bg-white/5 p-5 text-center backdrop-blur-sm">
      <p className="font-editorial text-3xl font-bold text-[#D6A84F] sm:text-4xl">
        {value.toLocaleString("en-US")}
        {suffix}
      </p>
      <p className="mt-1.5 text-xs uppercase tracking-wider text-slate-300">
        {label}
      </p>
    </div>
  );
}

function About({ embedded = false }) {
  const prefersReducedMotion = useReducedMotion();

  const Wrapper = embedded ? "div" : "main";

  return (
    <>
      {!embedded && <Navbar />}

      <Wrapper
        id={!embedded ? "main-content" : undefined}
        className={
          embedded
            ? "bg-white text-[#172033]"
            : "min-h-screen bg-white pt-20 text-[#172033]"
        }
      >
        {!embedded && (
          <section className="relative flex min-h-[430px] items-center overflow-hidden bg-[#101C35] text-white">
            <img
              src="https://images.unsplash.com/photo-1494412519320-aa613dfb7738?w=1800"
              alt="International cargo containers and maritime vessels"
              className="absolute inset-0 h-full w-full object-cover opacity-40"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-r from-[#091122] via-[#101C35]/85 to-[#244B80]/40"
            />
            <div className="relative z-10 mx-auto w-full max-w-7xl px-6 py-20">
              <BackButton to="/" label="Back to Home" className="mb-6" />
              <span className="inline-block text-xs font-bold uppercase tracking-[0.3em] text-[#D6A84F]">
                About GlobalTrade
              </span>
              <h1 className="font-editorial mt-4 text-4xl font-bold leading-tight sm:text-6xl">
                BUILDING TRUST.
                <span className="block text-[#D6A84F]">CONNECTING MARKETS.</span>
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg">
                Enabling manufacturers, wholesale buyers, and global
                distributors to execute compliant cross-border trade with
                confidence.
              </p>
            </div>
          </section>
        )}

        {/* Company Overview & Parallax Visual */}
        <section
          id={embedded ? "about" : undefined}
          className="scroll-mt-20 bg-white px-6 py-24"
        >
          <div className="mx-auto max-w-7xl">
            <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12">
              {/* Clipped + Parallax Port Visual */}
              <div className="relative lg:col-span-6">
                <ParallaxMedia
                  src="https://images.unsplash.com/photo-1578575437130-527eed3abbec?w=1100"
                  alt="Container shipping terminal operations"
                  className="h-[300px] rounded-3xl border border-slate-200 shadow-2xl sm:h-[380px] lg:h-[460px]"
                  range={26}
                />

                <motion.div
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.3 }}
                  className="card-sheen z-10 mt-4 rounded-2xl border border-[#D6A84F]/40 bg-[#101C35] p-5 text-white shadow-xl sm:absolute sm:-bottom-6 sm:right-6 sm:mt-0 sm:w-64"
                >
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#D6A84F]">
                    <Clock size={16} aria-hidden="true" />
                    <span>Since 2008</span>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-slate-200">
                    ISO-aligned sourcing, verified supplier governance, and
                    synchronized ocean-air freight across 45+ partner nations.
                  </p>
                </motion.div>
              </div>

              {/* Line-by-line Reveal Copy */}
              <div className="lg:col-span-6">
                {embedded ? (
                  <AnimatedHeading
                    eyebrow="Corporate Overview & Heritage"
                    title="BUILDING TRUST."
                    accent="CONNECTING MARKETS."
                  />
                ) : (
                  <AnimatedHeading
                    eyebrow="Corporate Overview & Heritage"
                    title="Your Strategic Bilateral"
                    accent="Trade Partner"
                  />
                )}

                <div className="mt-6 space-y-4 text-base leading-relaxed text-slate-600">
                  {[
                    "GlobalTrade connects verified international manufacturers, raw-material exporters, and enterprise procurement teams through disciplined supply-chain governance.",
                    "With over 18 years of hands-on cross-border trade expertise, we eliminate supplier uncertainty through on-site audits, laboratory compliance checks, and transparent Incoterms.",
                    "From container consolidation and customs brokerage to final warehouse delivery, our bilingual trade desks keep your cargo moving smoothly across every sea and air lane.",
                  ].map((paragraph, idx) => (
                    <motion.p
                      key={paragraph.slice(0, 24)}
                      initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.45, delay: 0.1 + idx * 0.1 }}
                    >
                      {paragraph}
                    </motion.p>
                  ))}
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <MagneticButton
                    href={embedded ? "#contact" : "/#contact"}
                    variant="navy"
                  >
                    Partner With Us
                  </MagneticButton>
                  <MagneticButton
                    to={!embedded ? "/products" : undefined}
                    href={embedded ? "#products" : undefined}
                    variant="outlineDark"
                  >
                    Explore Trade Catalog
                  </MagneticButton>
                </div>
              </div>
            </div>

            {/* Count-Up Metrics Band */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6 }}
              className="relative mt-20 grid grid-cols-2 gap-5 overflow-hidden rounded-3xl bg-[#101C35] p-6 shadow-xl sm:p-8 lg:grid-cols-4"
            >
              <FloatingMotes tone="gold" />
              {STATS.map((stat) => (
                <CountStat
                  key={stat.label}
                  target={stat.target}
                  suffix={stat.suffix}
                  label={stat.label}
                  reduceMotion={Boolean(prefersReducedMotion)}
                />
              ))}
            </motion.div>

            {/* Staggered Four Value Cards with 3D Interactive Tilt */}
            <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {CORE_PILLARS.map((pillar, idx) => {
                const Icon = pillar.icon;
                return (
                  <motion.div
                    key={pillar.title}
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.45, delay: idx * 0.08 }}
                    className="h-full"
                  >
                    <TiltCard3D className="card-sheen h-full rounded-2xl border border-slate-200 bg-[#F7F8FA] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#D6A84F] hover:bg-white hover:shadow-xl">
                      <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#101C35] text-[#D6A84F] transition-transform duration-300 group-hover:scale-110 group-hover:bg-[#244B80]">
                        <Icon size={21} aria-hidden="true" />
                      </span>
                      <h3 className="mt-4 text-lg font-bold text-[#101C35]">
                        {pillar.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-slate-600">
                        {pillar.description}
                      </p>
                    </TiltCard3D>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {!embedded && (
          <section className="bg-[#101C35] px-6 py-16 text-center text-white">
            <div className="mx-auto max-w-3xl">
              <PackageCheck
                size={36}
                className="mx-auto text-[#D6A84F]"
                aria-hidden="true"
              />
              <h2 className="font-editorial mt-4 text-3xl font-bold sm:text-4xl">
                Ready to Expand Your Global Supply Chain?
              </h2>
              <p className="mt-3 text-slate-300">
                Speak directly with our import, export, and logistics specialists.
              </p>
              <div className="mt-7 flex justify-center">
                <MagneticButton to="/#contact" variant="gold">
                  Start Trade Discussion
                </MagneticButton>
              </div>
            </div>
          </section>
        )}
      </Wrapper>

      {!embedded && <Footer />}
    </>
  );
}

export default About;
