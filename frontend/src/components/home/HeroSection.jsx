import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { Globe } from "lucide-react";
import GlobeCanvas from "../three/GlobeCanvas";
import MagneticButton from "../common/MagneticButton";

const HEADLINE_LINE_1 = ["CONNECTING", "BUSINESSES."];
const HEADLINE_LINE_2 = ["POWERING", "GLOBAL", "TRADE."];

const PARTICLES = [
  { id: 1, left: "8%", top: "24%", size: 4, delay: 0 },
  { id: 2, left: "18%", top: "68%", size: 5, delay: 1.1 },
  { id: 3, left: "32%", top: "18%", size: 3, delay: 0.6 },
  { id: 4, left: "46%", top: "78%", size: 4, delay: 1.8 },
  { id: 5, left: "61%", top: "14%", size: 5, delay: 0.4 },
  { id: 6, left: "78%", top: "82%", size: 4, delay: 1.5 },
  { id: 7, left: "89%", top: "28%", size: 3, delay: 0.9 },
];

function HeroSection() {
  const prefersReducedMotion = useReducedMotion();
  const [videoBlocked, setVideoBlocked] = useState(false);
  const heroRef = useRef(null);
  const bgVideoRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const bgParallaxY = useTransform(scrollYProgress, [0, 1], [0, 60]);
  const photoParallaxY = useTransform(scrollYProgress, [0, 1], [0, 90]);

  useEffect(() => {
    const heroEl = heroRef.current;
    const videoEl = bgVideoRef.current;
    if (!heroEl || !videoEl || prefersReducedMotion) return;

    if (typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          const playPromise = videoEl.play();
          if (playPromise && typeof playPromise.catch === "function") {
            playPromise.catch(() => {
              setVideoBlocked(true);
            });
          }
        } else {
          videoEl.pause();
        }
      },
      { threshold: 0.05 }
    );
    observer.observe(heroEl);
    return () => observer.disconnect();
  }, [prefersReducedMotion]);

  return (
    <section
      id="home"
      ref={heroRef}
      className="scroll-mt-20 relative flex min-h-screen items-center overflow-hidden bg-[#091122] pt-24 pb-16 text-white"
    >
      {/* Live Maritime Container Port Video Background with Scroll Parallax */}
      <motion.div
        aria-hidden="true"
        style={prefersReducedMotion ? undefined : { y: photoParallaxY }}
        className="pointer-events-none absolute -inset-y-12 inset-x-0 overflow-hidden"
      >
        {prefersReducedMotion || videoBlocked ? (
          <img
            src="/images/hero-port-bg.jpg"
            alt=""
            className="h-full w-full object-cover object-center opacity-100 brightness-100 contrast-105"
          />
        ) : (
          <video
            ref={bgVideoRef}
            autoPlay
            muted
            loop
            playsInline
            controls={false}
            disablePictureInPicture
            disableRemotePlayback
            preload="auto"
            poster="/images/hero-port-bg.jpg"
            onError={() => setVideoBlocked(true)}
            className="hero-bg-video h-full w-full scale-105 object-cover object-center opacity-95 brightness-100 contrast-105"
          >
            <source src="/videos/hero-port-live.mp4" type="video/mp4" />
          </video>
        )}
      </motion.div>

      {/* Balanced Editorial Vignette: Keeps Copy Crisp While Live Video Shines Through */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(100deg,rgba(7,14,29,0.76)_0%,rgba(12,24,48,0.46)_48%,rgba(9,18,36,0.2)_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_72%_48%,rgba(56,189,248,0.12),transparent_48%),linear-gradient(to_top,rgba(7,14,28,0.68)_0%,transparent_28%,rgba(7,14,28,0.38)_100%)]"
      />
      <div
        aria-hidden="true"
        className="animate-ambient-drift pointer-events-none absolute -left-24 top-20 h-96 w-96 rounded-full bg-[#244B80]/30 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="animate-ambient-drift pointer-events-none absolute -right-24 bottom-12 h-96 w-96 rounded-full bg-[#D6A84F]/15 blur-3xl"
      />

      {/* Animated Global Network Connecting Lines (SVG) with subtle scroll parallax */}
      <motion.svg
        aria-hidden="true"
        viewBox="0 0 1440 760"
        fill="none"
        style={prefersReducedMotion ? undefined : { y: bgParallaxY }}
        className="pointer-events-none absolute inset-0 h-full w-full opacity-35"
        preserveAspectRatio="xMidYMid slice"
      >
        <path
          d="M-40 520 C 260 320, 560 440, 860 240 S 1260 220, 1480 140"
          stroke="#D6A84F"
          strokeWidth="1.5"
          strokeDasharray="10 12"
          className="animate-route-dash"
        />
        <path
          d="M120 710 C 420 510, 740 580, 1080 390 S 1340 430, 1490 300"
          stroke="#5E8CD0"
          strokeWidth="1.2"
          strokeDasharray="8 14"
          className="animate-route-dash"
        />
        <circle cx="290" cy="390" r="4" fill="#D6A84F" />
        <circle cx="860" cy="240" r="5" fill="#D6A84F" />
        <circle cx="1080" cy="390" r="4" fill="#5E8CD0" />
      </motion.svg>

      {/* Depth Floating Particles */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        {PARTICLES.map((p) => (
          <motion.span
            key={p.id}
            style={{ left: p.left, top: p.top, width: p.size, height: p.size }}
            animate={
              prefersReducedMotion
                ? undefined
                : { y: [0, -18, 0], opacity: [0.25, 0.75, 0.25] }
            }
            transition={{
              duration: 5 + p.delay,
              repeat: Infinity,
              delay: p.delay,
              ease: "easeInOut",
            }}
            className="absolute rounded-full bg-[#D6A84F]/70"
          />
        ))}
      </div>

      {/* Main Content Container */}
      <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-8 px-4 sm:gap-12 sm:px-6 lg:grid-cols-12">
        {/* Editorial Copy & Sequence */}
        <div className="min-w-0 lg:col-span-7">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="inline-flex max-w-full flex-wrap items-center gap-1.5 rounded-full border border-[#D6A84F]/40 bg-white/5 px-2.5 py-1 text-[9px] font-semibold uppercase tracking-[0.08em] text-[#E4C076] backdrop-blur-md sm:gap-2.5 sm:px-4 sm:py-2 sm:text-xs sm:tracking-[0.22em]"
          >
            <Globe size={14} className="shrink-0 text-[#D6A84F]" aria-hidden="true" />
            <span>Global Sourcing · Import · Export · Supply Chain</span>
          </motion.div>

          <h1 className="font-editorial mt-5 text-[1.45rem] min-[360px]:text-3xl font-bold leading-[1.08] tracking-tight text-white sm:mt-7 sm:text-5xl md:text-6xl xl:text-[4.25rem]">
            <span className="block">
              {HEADLINE_LINE_1.map((word, idx) => (
                <motion.span
                  key={word}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 26 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, delay: 0.3 + idx * 0.12, ease: [0.22, 1, 0.36, 1] }}
                  className="mr-2 inline-block sm:mr-3"
                >
                  {word}
                </motion.span>
              ))}
            </span>
            <span className="mt-1 block text-[#D6A84F]">
              {HEADLINE_LINE_2.map((word, idx) => (
                <motion.span
                  key={word}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 28 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.55,
                    delay: 0.54 + idx * 0.12,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="mr-2 inline-block sm:mr-3"
                >
                  {word}
                </motion.span>
              ))}
            </span>
          </h1>

          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg"
          >
            Your trusted partner in international sourcing, import, export and
            global supply chain solutions.
          </motion.p>

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 1.0, ease: [0.22, 1, 0.36, 1] }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <MagneticButton href="#services" variant="gold">
              Explore Our Services
            </MagneticButton>
            <MagneticButton href="#contact" variant="glass">
              Start Trading
            </MagneticButton>
          </motion.div>

          {/* Corridor Telemetry Strip */}
          <motion.dl
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 1.15 }}
            className="mt-8 grid max-w-2xl grid-cols-3 gap-2 border-t border-white/15 pt-5 sm:mt-12 sm:gap-4 sm:pt-7"
          >
            <div>
              <dt className="text-[9px] uppercase tracking-wider text-slate-400 min-[360px]:text-[10px] sm:text-xs">
                Global Corridors
              </dt>
              <dd className="mt-1 font-editorial text-sm font-bold text-[#D6A84F] min-[360px]:text-lg sm:text-2xl md:text-3xl">
                45+ Nations
              </dd>
            </div>
            <div>
              <dt className="text-[9px] uppercase tracking-wider text-slate-400 min-[360px]:text-[10px] sm:text-xs">
                Vetted Suppliers
              </dt>
              <dd className="mt-1 font-editorial text-sm font-bold text-white min-[360px]:text-lg sm:text-2xl md:text-3xl">
                1,200+
              </dd>
            </div>
            <div>
              <dt className="text-[9px] uppercase tracking-wider text-slate-400 min-[360px]:text-[10px] sm:text-xs">
                On-Time Dispatch
              </dt>
              <dd className="mt-1 font-editorial text-sm font-bold text-white min-[360px]:text-lg sm:text-2xl md:text-3xl">
                98.7%
              </dd>
            </div>
          </motion.dl>
        </div>

        {/* Interactive 3D Globe + Floating Cargo/Flight Visuals */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="relative min-w-0 lg:col-span-5"
        >
          <div className="relative mx-auto aspect-square w-full max-w-[248px] min-[360px]:max-w-[330px] sm:aspect-auto sm:h-[440px] sm:max-w-[540px] lg:h-[510px]">
            <GlobeCanvas className="h-full w-full" interactive />
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default HeroSection;
