import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  CheckCircle2,
  ClipboardCheck,
  FileText,
  Globe,
  Handshake,
  MapPin,
  Package,
  Plane,
  Send,
  Ship,
  Truck,
} from "lucide-react";
import Navbar from "../../components/navigation/Navbar";
import Footer from "../../components/navigation/Footer";
import BackButton from "../../components/common/Button";
import MagneticButton from "../../components/common/MagneticButton";
import {
  AnimatedHeading,
  FloatingMotes,
  GlowingRouteLines,
  ParallaxMedia,
  RevealBlock,
  TiltCard3D,
} from "../../components/common/MotionPrimitives";
import { useTradeStore } from "../../hooks/useTradeStore";

const EXPORT_CAPABILITIES = [
  "Export sourcing",
  "International buyers",
  "Product documentation",
  "Packaging and labelling",
  "Freight forwarding",
  "Customs clearance",
  "International distribution",
];

const EXPORT_WORKFLOW = [
  {
    step: "01",
    icon: Send,
    title: "Submit export enquiry",
    detail: "Provide catalogue items, monthly capacity, and target export markets.",
  },
  {
    step: "02",
    icon: Package,
    title: "Share product details",
    detail: "Prepare HS classification, MSDS/compliance certificates, and export packaging specs.",
  },
  {
    step: "03",
    icon: Globe,
    title: "Connect with international buyers",
    detail: "Match output with vetted importers, wholesale groups, and regional distributors.",
  },
  {
    step: "04",
    icon: Handshake,
    title: "Negotiate commercial terms",
    detail: "Lock MOQs, Incoterms (FOB/CIF/DDP), and verified LC/escrow payment structures.",
  },
  {
    step: "05",
    icon: FileText,
    title: "Prepare export documents",
    detail: "Compile Commercial Invoice, Packing List, Certificate of Origin, and Phytosanitary/COA.",
  },
  {
    step: "06",
    icon: Ship,
    title: "Ship products internationally",
    detail: "Load sealed containers or priority air pallets with real-time carrier tracking.",
  },
  {
    step: "07",
    icon: Truck,
    title: "Complete delivery",
    detail: "Coordinate destination customs clearance and buyer handover confirmation.",
  },
];

const DESTINATIONS = [
  { name: "Rotterdam, NL", x: "48%", y: "26%" },
  { name: "Dubai, UAE", x: "59%", y: "44%" },
  { name: "Singapore", x: "77%", y: "58%" },
  { name: "Savannah, US", x: "24%", y: "36%" },
];

function Export({ embedded = false }) {
  const prefersReducedMotion = useReducedMotion();
  const { submitSupplierEnquiry } = useTradeStore();
  const [selectedDest, setSelectedDest] = useState(DESTINATIONS[0]);
  const [enquiry, setEnquiry] = useState({
    name: "",
    email: "",
    product: "",
    destination: "",
    notes: "",
  });
  const [status, setStatus] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!enquiry.name.trim() || !enquiry.email.trim() || !enquiry.product.trim()) {
      setStatus("Please complete your name, email, and export product details.");
      return;
    }
    submitSupplierEnquiry({
      supplierName: enquiry.name.trim(),
      email: enquiry.email.trim(),
      productOffered: enquiry.product.trim(),
      originCountry: enquiry.destination.trim() || "Export Market",
      notes: enquiry.notes.trim(),
      source: "Export Products Page",
    });
    setStatus("Export enquiry saved locally in browser localStorage.");
    setEnquiry({ name: "", email: "", product: "", destination: "", notes: "" });
  };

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
              src="https://images.unsplash.com/photo-1578575437130-527eed3abbec?w=1800"
              alt="International export cargo terminal and vessels"
              className="absolute inset-0 h-full w-full object-cover opacity-40"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-r from-[#091122] via-[#101C35]/85 to-[#244B80]/45"
            />
            <div className="relative z-10 mx-auto w-full max-w-7xl px-6 py-20">
              <BackButton to="/" label="Back to Home" className="mb-6" />
              <span className="inline-flex items-center gap-2 rounded-full border border-[#D6A84F]/40 bg-[#D6A84F]/15 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-[#E4C076]">
                <Plane size={15} aria-hidden="true" />
                Global Export Solutions
              </span>
              <h1 className="font-editorial mt-4 text-4xl font-bold leading-tight sm:text-6xl">
                TAKE YOUR BUSINESS <span className="text-[#D6A84F]">GLOBAL.</span>
              </h1>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg">
                Connect your products with qualified international buyers backed
                by export labeling compliance, air/ocean freight, and customs
                clearance.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <MagneticButton href="#export-enquiry" variant="gold">
                  Start Exporting
                </MagneticButton>
                <MagneticButton href="#export-workflow" variant="glass">
                  View Export Process
                </MagneticButton>
              </div>
            </div>
          </section>
        )}

        {/* Export Overview + Aircraft / Ship / Interactive Corridor Stage */}
        <section
          id={embedded ? "export" : undefined}
          className="scroll-mt-20 px-6 py-24"
        >
          <div className="mx-auto max-w-7xl">
            <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
              {/* Animated Air + Sea Export Stage */}
              <div className="relative order-2 overflow-hidden rounded-3xl border border-slate-200 bg-[#101C35] p-6 text-white shadow-2xl sm:p-8 lg:order-1 lg:col-span-6">
                <GlowingRouteLines opacityClass="opacity-20" />
                <FloatingMotes tone="blue" />

                {/* Animated Cargo Aircraft Flight Corridor */}
                <div className="relative z-10 mb-5 h-24 overflow-hidden rounded-2xl border border-white/15 bg-[#091122] p-4">
                  <p className="text-[11px] font-bold uppercase tracking-widest text-[#D6A84F]">
                    Live Priority Air &amp; Sea Export Route
                  </p>
                  <motion.div
                    animate={
                      prefersReducedMotion
                        ? undefined
                        : { x: ["-10%", "88%"], y: [4, -12, 4] }
                    }
                    transition={{
                      duration: 7,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                    className="mt-3 inline-flex items-center gap-2 rounded-full border border-[#D6A84F]/40 bg-[#244B80] px-3 py-1 text-xs font-semibold text-white shadow-lg"
                  >
                    <Plane size={14} className="text-[#D6A84F]" aria-hidden="true" />
                    <span>Air Freight</span>
                  </motion.div>
                </div>

                {/* Interactive Export Destination Map Card */}
                <div className="relative z-10 overflow-hidden rounded-2xl border border-white/15 bg-[#091122]">
                  <ParallaxMedia
                    src="https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?w=1000"
                    alt="Export containers loading at deep-water maritime hub"
                    className="h-60 w-full opacity-55"
                    range={14}
                  />

                  {/* Route Overlay + Interactive Markers */}
                  <div className="absolute inset-0">
                    {DESTINATIONS.map((dest) => {
                      const active = selectedDest.name === dest.name;
                      return (
                        <button
                          key={dest.name}
                          type="button"
                          onClick={() => setSelectedDest(dest)}
                          style={{ left: dest.x, top: dest.y }}
                          className={`absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-bold shadow-lg transition ${
                            active
                              ? "bg-[#D6A84F] text-[#101C35] scale-110"
                              : "bg-[#101C35]/90 text-white hover:bg-[#244B80]"
                          }`}
                        >
                          {active && (
                            <span
                              aria-hidden="true"
                              className="animate-beacon absolute inset-0 rounded-full bg-[#D6A84F]/50"
                            />
                          )}
                          <MapPin size={11} className="relative z-10" aria-hidden="true" />
                          <span className="relative z-10">{dest.name}</span>
                        </button>
                      );
                    })}
                  </div>

                  {/* Animated Ship & Container Loading Strip */}
                  <div className="relative flex flex-wrap items-center justify-between gap-2 bg-[#091122]/95 px-4 py-3 text-xs">
                    <motion.span
                      animate={prefersReducedMotion ? undefined : { x: [0, 14, 0] }}
                      transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
                      className="inline-flex items-center gap-2 font-semibold text-[#E4C076]"
                    >
                      <Ship size={15} aria-hidden="true" />
                      <span>Destination Hub: {selectedDest.name}</span>
                    </motion.span>
                    <span className="text-slate-300">ISO Container Sealed</span>
                  </div>
                </div>
              </div>

              {/* Right Copy */}
              <div className="order-1 lg:order-2 lg:col-span-6">
                <AnimatedHeading
                  eyebrow="Outbound Market Expansion"
                  title={embedded ? "TAKE YOUR BUSINESS" : "Reach Overseas Distributors"}
                  accent={embedded ? "GLOBAL." : "Seamlessly"}
                  subtitle="Scale exports into Europe, North America, the Middle East, and Asia-Pacific with structured buyer introductions, regulatory documentation, and door-to-port forwarding."
                />

                <ul className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {EXPORT_CAPABILITIES.map((item, idx) => (
                    <motion.li
                      key={item}
                      initial={prefersReducedMotion ? false : { opacity: 0, x: 16 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{ duration: 0.4, delay: idx * 0.05 }}
                      whileHover={prefersReducedMotion ? undefined : { y: -2, scale: 1.01 }}
                      className="flex items-center gap-2.5 rounded-xl border border-slate-200 bg-[#F7F8FA] px-4 py-3 text-sm font-semibold text-[#101C35] transition hover:border-[#D6A84F] hover:bg-white hover:shadow-md"
                    >
                      <CheckCircle2
                        size={17}
                        className="shrink-0 text-[#D6A84F]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </motion.li>
                  ))}
                </ul>

                <RevealBlock delay={0.18} className="mt-8 flex flex-wrap gap-4">
                  <MagneticButton
                    href={embedded ? "#contact" : "#export-enquiry"}
                    variant="gold"
                  >
                    Start Exporting
                  </MagneticButton>
                  {embedded && (
                    <MagneticButton href="#products" variant="outlineDark">
                      Browse Export Catalogue
                    </MagneticButton>
                  )}
                </RevealBlock>
              </div>
            </div>

           
          </div>
        </section>

        {/* Standalone Export Enquiry Form */}
        {!embedded && (
          <section id="export-enquiry" className="bg-[#F7F8FA] px-6 py-20">
            <div className="mx-auto max-w-3xl rounded-3xl border border-slate-200 bg-white p-6 shadow-md sm:p-10">
              <h2 className="font-editorial text-3xl font-bold text-[#101C35]">
                Start Your Export Enquiry
              </h2>
              <p className="mt-2 text-sm text-slate-600">
                Tell us what you manufacture or supply and your target markets.
              </p>

              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="exp-name" className="mb-1 block text-xs font-semibold text-[#172033]">
                      Full Name *
                    </label>
                    <input
                      id="exp-name"
                      type="text"
                      value={enquiry.name}
                      onChange={(e) => setEnquiry((p) => ({ ...p, name: e.target.value }))}
                      required
                      className="w-full rounded-xl border border-slate-300 bg-[#F7F8FA] px-4 py-2.5 text-sm"
                    />
                  </div>
                  <div>
                    <label htmlFor="exp-email" className="mb-1 block text-xs font-semibold text-[#172033]">
                      Email Address *
                    </label>
                    <input
                      id="exp-email"
                      type="email"
                      value={enquiry.email}
                      onChange={(e) => setEnquiry((p) => ({ ...p, email: e.target.value }))}
                      required
                      className="w-full rounded-xl border border-slate-300 bg-[#F7F8FA] px-4 py-2.5 text-sm"
                    />
                  </div>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="exp-prod" className="mb-1 block text-xs font-semibold text-[#172033]">
                      Export Product Name *
                    </label>
                    <input
                      id="exp-prod"
                      type="text"
                      value={enquiry.product}
                      onChange={(e) => setEnquiry((p) => ({ ...p, product: e.target.value }))}
                      required
                      className="w-full rounded-xl border border-slate-300 bg-[#F7F8FA] px-4 py-2.5 text-sm"
                    />
                  </div>
                  <div>
                    <label htmlFor="exp-dest" className="mb-1 block text-xs font-semibold text-[#172033]">
                      Target Destination Countries
                    </label>
                    <input
                      id="exp-dest"
                      type="text"
                      value={enquiry.destination}
                      onChange={(e) => setEnquiry((p) => ({ ...p, destination: e.target.value }))}
                      className="w-full rounded-xl border border-slate-300 bg-[#F7F8FA] px-4 py-2.5 text-sm"
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="exp-notes" className="mb-1 block text-xs font-semibold text-[#172033]">
                    Volume Capacity &amp; Certifications
                  </label>
                  <textarea
                    id="exp-notes"
                    rows={3}
                    value={enquiry.notes}
                    onChange={(e) => setEnquiry((p) => ({ ...p, notes: e.target.value }))}
                    className="w-full rounded-xl border border-slate-300 bg-[#F7F8FA] px-4 py-2.5 text-sm"
                  />
                </div>
                {status && (
                  <p role="status" className="rounded-xl bg-[#101C35] px-4 py-3 text-xs font-medium text-[#E4C076]">
                    {status}
                  </p>
                )}
                <MagneticButton type="submit" variant="gold">
                  Submit Export Enquiry
                </MagneticButton>
              </form>
            </div>
          </section>
        )}
      </Wrapper>

      {!embedded && <Footer />}
    </>
  );
}

export default Export;
