import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Globe, MapPin, Pause, Play, Ship, Sparkles, Timer } from "lucide-react";
import GlobeCanvas from "../three/GlobeCanvas";
import { TRADE_HUBS } from "../three/globeData";
import MagneticButton from "../common/MagneticButton";
import {
  AnimatedHeading,
  FloatingMotes,
  GlowingRouteLines,
} from "../common/MotionPrimitives";

function GlobalNetworkSection() {
  const prefersReducedMotion = useReducedMotion();
  const [selectedHub, setSelectedHub] = useState(TRADE_HUBS[0]);
  const [hoveredHub, setHoveredHub] = useState(null);
  const [paused, setPaused] = useState(false);

  const activeHub = hoveredHub || selectedHub;

  return (
    <section
      id="network"
      className="scroll-mt-20 relative overflow-hidden bg-[#101C35] px-6 py-24 text-white"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_75%_30%,rgba(36,75,128,0.45),transparent_55%),radial-gradient(circle_at_15%_80%,rgba(214,168,79,0.12),transparent_45%)]"
      />
      <GlowingRouteLines opacityClass="opacity-20" />
      <FloatingMotes tone="blue" />

      <div className="relative z-10 mx-auto max-w-7xl">
        <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <AnimatedHeading
              theme="dark"
              eyebrow="Global Network Visualization"
              title="Interactive 3D Maritime &"
              accent="Trade Corridors"
              subtitle="Select a country marker or click any trade hub below to inspect active shipping capacity, buyer-supplier coverage, and transit benchmarks."
            />
          </div>

          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            className="inline-flex min-h-[44px] w-fit cursor-pointer items-center gap-2 rounded-xl border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-white transition hover:border-[#D6A84F] hover:text-[#E4C076]"
          >
            {paused ? (
              <>
                <Play size={15} aria-hidden="true" />
                Resume Globe Rotation
              </>
            ) : (
              <>
                <Pause size={15} aria-hidden="true" />
                Pause Globe Rotation
              </>
            )}
          </button>
        </div>

        <div className="grid items-center gap-10 lg:grid-cols-12">
          {/* 3D Three.js Trade Map */}
          <div className="relative lg:col-span-7">
            <div className="relative h-[380px] w-full overflow-hidden rounded-3xl border border-white/10 bg-[#091122]/80 shadow-2xl sm:h-[480px]">
              <GlobeCanvas
                className="h-full w-full"
                selectedHubId={activeHub.id}
                onSelectHub={(hub) => setSelectedHub(hub)}
                onHoverHub={(hub) => setHoveredHub(hub)}
                paused={paused}
                interactive
              />

              {/* Live Popup Badge Over Globe */}
              <div className="pointer-events-none absolute left-4 top-4 rounded-xl border border-white/15 bg-[#101C35]/90 px-4 py-2.5 backdrop-blur-md">
                <p className="text-[11px] uppercase tracking-wider text-[#D6A84F]">
                  Active Corridor Pin
                </p>
                <p className="text-sm font-bold text-white">
                  {activeHub.city}, {activeHub.country}
                </p>
              </div>
            </div>
          </div>

          {/* Hub Selector + Destination Popup Panel */}
          <div className="space-y-6 lg:col-span-5">
            {/* Country / Port Pills */}
            <div
              role="group"
              aria-label="Global trade hub destinations"
              className="flex flex-wrap gap-2.5"
            >
              {TRADE_HUBS.map((hub) => {
                const isSelected = activeHub.id === hub.id;
                return (
                  <button
                    key={hub.id}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => {
                      setSelectedHub(hub);
                      setHoveredHub(null);
                    }}
                    onMouseEnter={() => setHoveredHub(hub)}
                    onMouseLeave={() => setHoveredHub(null)}
                    className={`relative inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                      isSelected
                        ? "text-[#101C35]"
                        : "border border-white/15 bg-white/5 text-slate-200 hover:border-[#D6A84F]/60 hover:text-white"
                    }`}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="network-hub-active-pill"
                        transition={{ type: "spring", stiffness: 360, damping: 28 }}
                        className="absolute inset-0 rounded-full bg-[#D6A84F] shadow-md shadow-[#D6A84F]/25"
                      />
                    )}
                    <MapPin size={13} className="relative z-10" aria-hidden="true" />
                    <span className="relative z-10">{hub.country}</span>
                  </button>
                );
              })}
            </div>

            {/* Selected Destination Info Card */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeHub.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
                className="rounded-2xl border border-[#D6A84F]/35 bg-[#172748]/80 p-6 shadow-2xl backdrop-blur-md"
              >
                <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-4">
                  <div>
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-[#D6A84F]">
                      <Globe size={14} aria-hidden="true" />
                      {activeHub.role}
                    </span>
                    <h3 className="font-editorial mt-2 text-2xl font-bold text-white">
                      {activeHub.city} — {activeHub.country}
                    </h3>
                  </div>
                  <span className="rounded-lg bg-white/10 px-3 py-1 text-xs font-semibold text-[#E4C076]">
                    Verified Hub
                  </span>
                </div>

                <dl className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="rounded-xl border border-white/10 bg-[#091122]/60 p-3.5">
                    <dt className="flex items-center gap-1.5 text-xs text-slate-400">
                      <Ship size={14} className="text-[#D6A84F]" aria-hidden="true" />
                      Annual Container Flow
                    </dt>
                    <dd className="mt-1 text-sm font-bold text-white">
                      {activeHub.volume}
                    </dd>
                  </div>
                  <div className="rounded-xl border border-white/10 bg-[#091122]/60 p-3.5">
                    <dt className="flex items-center gap-1.5 text-xs text-slate-400">
                      <Timer size={14} className="text-[#D6A84F]" aria-hidden="true" />
                      Estimated Transit
                    </dt>
                    <dd className="mt-1 text-sm font-bold text-white">
                      {activeHub.leadTime}
                    </dd>
                  </div>
                </dl>

                <div className="mt-4 rounded-xl border border-white/10 bg-[#091122]/60 p-3.5">
                  <p className="flex items-center gap-1.5 text-xs text-slate-400">
                    <Sparkles size={14} className="text-[#D6A84F]" aria-hidden="true" />
                    Key Commodities &amp; Trade Desk Focus
                  </p>
                  <p className="mt-1 text-sm font-medium text-slate-100">
                    {activeHub.specialties}
                  </p>
                </div>

                <div className="mt-6">
                  <MagneticButton href="#contact" variant="gold" className="w-full">
                    Book Route via {activeHub.city}
                  </MagneticButton>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

export default GlobalNetworkSection;
