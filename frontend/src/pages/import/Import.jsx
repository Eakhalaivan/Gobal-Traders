import { useState } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import {
  Box,
  CheckCircle2,
  ClipboardCheck,
  FileCheck2,
  PackageSearch,
  SearchCheck,
  Send,
  ShieldCheck,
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

const IMPORT_CAPABILITIES = [
  "Global sourcing",
  "Supplier identification",
  "Product inspection",
  "Quality verification",
  "Shipping coordination",
  "Customs documentation",
  "Delivery management",
];

const IMPORT_WORKFLOW = [
  {
    step: "01",
    icon: Send,
    title: "Submit sourcing enquiry",
    detail:
      "Share technical specs, HS code targets, volume requirements, and delivery port details.",
  },
  {
    step: "02",
    icon: PackageSearch,
    title: "Identify international suppliers",
    detail:
      "Our procurement teams shortlist audited overseas manufacturers aligned with your standards.",
  },
  {
    step: "03",
    icon: SearchCheck,
    title: "Compare quotations",
    detail:
      "Benchmark landed pricing across FOB, CIF, and DDP terms alongside production lead times.",
  },
  {
    step: "04",
    icon: ShieldCheck,
    title: "Verify product quality",
    detail:
      "Independent pre-shipment AQL testing, factory compliance audits, and sample validation.",
  },
  {
    step: "05",
    icon: Ship,
    title: "Arrange international shipping",
    detail:
      "Book contracted ocean FCL/LCL containers or priority air cargo with marine insurance.",
  },
  {
    step: "06",
    icon: FileCheck2,
    title: "Complete customs clearance",
    detail:
      "Verify Bills of Lading, Certificate of Origin, commercial invoices, and duty filings.",
  },
  {
    step: "07",
    icon: Truck,
    title: "Deliver products",
    detail:
      "Execute bonded port release, inland drayage, and verified warehouse Proof of Delivery.",
  },
];

const FLOATING_CARDS = [
  {
    title: "Precision Industrial Equipment",
    origin: "Hamburg -> Chennai",
    hs: "HS 8459.61",
    image: "https://images.unsplash.com/photo-1565043589221-1a6fd9ae45c7?w=500",
  },
  {
    title: "316L Stainless Raw Coils",
    origin: "Busan -> Mundra",
    hs: "HS 7219.33",
    image: "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?w=500",
  },
];

function Import({ embedded = false }) {
  const prefersReducedMotion = useReducedMotion();
  const { products, submitBuyerEnquiry } = useTradeStore();
  const [activeStep, setActiveStep] = useState(0);
  const [enquiry, setEnquiry] = useState({
    name: "",
    email: "",
    product: "",
    origin: "",
    notes: "",
  });
  const [status, setStatus] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!enquiry.name.trim() || !enquiry.email.trim() || !enquiry.product.trim()) {
      setStatus("Please fill in your name, email, and required product details.");
      return;
    }
    submitBuyerEnquiry({
      buyerName: enquiry.name.trim(),
      email: enquiry.email.trim(),
      productName: enquiry.product.trim(),
      country: enquiry.origin.trim() || "International",
      notes: enquiry.notes.trim(),
      source: "Import Products Page",
    });
    setStatus("Import sourcing enquiry saved locally in browser localStorage.");
    setEnquiry({ name: "", email: "", product: "", origin: "", notes: "" });
  };

  const importCatalog = products.filter(
    (p) => p.tradeType === "Import" || p.tradeType === "Both"
  );

  const Wrapper = embedded ? "div" : "main";

  return (
    <>
      {!embedded && <Navbar />}

      <Wrapper
        id={!embedded ? "main-content" : undefined}
        className={
          embedded
            ? "bg-[#F7F8FA] text-[#172033]"
            : "min-h-screen bg-[#F7F8FA] pt-20 text-[#172033]"
        }
      >
        {/* Standalone Route Hero */}
        {!embedded && (
          <section className="relative flex min-h-[430px] items-center overflow-hidden bg-[#101C35] text-white">
            <img
              src="https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?w=1800"
              alt="International cargo vessel arriving at import port terminal"
              className="absolute inset-0 h-full w-full object-cover opacity-40"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-r from-[#091122] via-[#101C35]/85 to-[#244B80]/45"
            />
            <div className="relative z-10 mx-auto w-full max-w-7xl px-6 py-20">
              <BackButton to="/" label="Back to Home" className="mb-6" />
              <span className="inline-flex items-center gap-2 rounded-full border border-[#D6A84F]/40 bg-[#D6A84F]/15 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-[#E4C076]">
                <Ship size={15} aria-hidden="true" />
                Global Import Solutions
              </span>
              <h1 className="font-editorial mt-4 text-4xl font-bold leading-tight sm:text-6xl">
                IMPORT WITH <span className="text-[#D6A84F]">CONFIDENCE.</span>
              </h1>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg">
                From verified overseas manufacturer sourcing and pre-shipment
                inspections to customs brokerage and port-to-warehouse delivery.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <MagneticButton href="#import-workflow" variant="gold">
                  Explore 7-Step Import Flow
                </MagneticButton>
                <MagneticButton href="#import-enquiry" variant="glass">
                  Submit Import Request
                </MagneticButton>
              </div>
            </div>
          </section>
        )}

        {/* Core Import Overview + Animated Vessel, Containers & 7-Step Workflow */}
        <section
          id={embedded ? "import" : undefined}
          className="scroll-mt-20 px-6 py-24"
        >
          <div className="mx-auto max-w-7xl">
            <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
              {/* Left Copy & Capabilities */}
              <div className="lg:col-span-6">
                <AnimatedHeading
                  eyebrow="Inbound Supply Chain"
                  title={embedded ? "IMPORT WITH" : "Zero-Friction International"}
                  accent={embedded ? "CONFIDENCE." : "Procurement"}
                  subtitle="We manage every stage of inbound trade—combining factory vetting, inspection controls, customs documentation, and contracted container logistics under one accountable team."
                />

                <ul className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {IMPORT_CAPABILITIES.map((item, idx) => (
                    <motion.li
                      key={item}
                      initial={prefersReducedMotion ? false : { opacity: 0, x: -16 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{ duration: 0.4, delay: idx * 0.05 }}
                      whileHover={prefersReducedMotion ? undefined : { y: -2, scale: 1.01 }}
                      className="flex items-center gap-2.5 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-[#101C35] shadow-xs transition hover:border-[#D6A84F] hover:shadow-md"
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
                    href={embedded ? "#services" : "#import-enquiry"}
                    variant="navy"
                  >
                    Explore Import Services
                  </MagneticButton>
                </RevealBlock>
              </div>

              {/* Right Visual Stage: Cargo Ship Enters from Right + Containers + Floating Product Cards */}
              <div className="relative overflow-hidden rounded-3xl border border-slate-200 bg-[#101C35] p-6 text-white shadow-2xl sm:p-8 lg:col-span-6">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(214,168,79,0.22),transparent_50%)]"
                />
                <GlowingRouteLines opacityClass="opacity-20" />
                <FloatingMotes tone="gold" />

                {/* Animated Shipping Route Track */}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 600 120"
                  fill="none"
                  className="relative z-10 mb-4 h-16 w-full"
                >
                  <path
                    d="M15 80 C 180 15, 390 105, 585 38"
                    stroke="#D6A84F"
                    strokeWidth="2"
                    strokeDasharray="8 8"
                    className="animate-route-dash"
                  />
                  <circle cx="15" cy="80" r="5" fill="#5E8CD0" />
                  <circle cx="585" cy="38" r="5" fill="#D6A84F" />
                </svg>

                {/* Cargo Vessel Entering from Right with Parallax Curtain Reveal */}
                <motion.div
                  initial={prefersReducedMotion ? false : { x: 110, opacity: 0 }}
                  whileInView={{ x: 0, opacity: 1 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                  className="relative z-10 overflow-hidden rounded-2xl border border-white/15 bg-[#091122]"
                >
                  <ParallaxMedia
                    src="https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?w=1000"
                    alt="Cargo ship approaching destination port terminal"
                    className="h-56 w-full opacity-85"
                    range={14}
                  />
                  <div className="flex items-center justify-between bg-[#091122]/95 px-4 py-3 text-xs">
                    <span className="inline-flex items-center gap-2 font-semibold text-[#E4C076]">
                      <Ship size={15} aria-hidden="true" />
                      FCL Container Vessel Inbound
                    </span>
                    <span className="text-slate-300">Customs Pre-Cleared</span>
                  </div>
                </motion.div>

                {/* Staggered Containers Locking Into Position + Floating Import Product Cards */}
                <div className="relative z-10 mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {FLOATING_CARDS.map((card, idx) => (
                    <motion.div
                      key={card.title}
                      initial={prefersReducedMotion ? false : { x: 40, opacity: 0 }}
                      whileInView={{ x: 0, opacity: 1 }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{ duration: 0.55, delay: 0.25 + idx * 0.14 }}
                    >
                      <TiltCard3D className="card-sheen flex items-center gap-3 rounded-xl border border-white/15 bg-white/10 p-3 backdrop-blur-md transition hover:border-[#D6A84F]/60">
                        <div className="flex items-center gap-3">
                          <img
                            src={card.image}
                            alt={card.title}
                            loading="lazy"
                            className="h-14 w-14 shrink-0 rounded-lg object-cover"
                          />
                          <div className="min-w-0">
                            <p className="truncate text-xs font-bold text-white">
                              {card.title}
                            </p>
                            <p className="mt-0.5 text-[11px] text-[#E4C076]">{card.origin}</p>
                            <p className="inline-flex items-center gap-1 text-[10px] text-slate-300">
                              <Box size={11} aria-hidden="true" />
                              {card.hs}
                            </p>
                          </div>
                        </div>
                      </TiltCard3D>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>

            {/* Interactive 7-Step Import Workflow */}
            <div
              id="import-workflow"
              className="mt-20 rounded-3xl border border-slate-200 bg-white p-6 shadow-md sm:p-10"
            >
              <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                <div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.25em] text-[#244B80]">
                    <ClipboardCheck size={15} className="text-[#D6A84F]" aria-hidden="true" />
                    Interactive Import Workflow
                  </span>
                  <h3 className="font-editorial mt-2 text-2xl font-bold text-[#101C35] sm:text-3xl">
                    7-Stage Verified Import Execution
                  </h3>
                </div>
                <span className="text-xs font-semibold text-slate-500">
                  Step {activeStep + 1} of {IMPORT_WORKFLOW.length}
                </span>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-7">
                {IMPORT_WORKFLOW.map((stage, idx) => {
                  const Icon = stage.icon;
                  const active = activeStep === idx;
                  return (
                    <button
                      key={stage.step}
                      type="button"
                      onClick={() => setActiveStep(idx)}
                      className={`flex cursor-pointer flex-col justify-between rounded-2xl border p-4 text-left transition ${
                        active
                          ? "border-[#D6A84F] bg-[#101C35] text-white shadow-lg"
                          : "border-slate-200 bg-[#F7F8FA] text-[#172033] hover:border-[#244B80]/50 hover:bg-white"
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span
                          className={`font-editorial text-lg font-bold ${
                            active ? "text-[#D6A84F]" : "text-[#244B80]"
                          }`}
                        >
                          {stage.step}
                        </span>
                        <Icon
                          size={17}
                          className={active ? "text-[#D6A84F]" : "text-slate-500"}
                          aria-hidden="true"
                        />
                      </div>
                      <p className="mt-3 text-xs font-bold leading-snug">
                        {stage.title}
                      </p>
                    </button>
                  );
                })}
              </div>

              <div className="mt-6 rounded-2xl border border-[#D6A84F]/30 bg-[#F7F8FA] p-5">
                <p className="text-xs font-bold uppercase tracking-wider text-[#244B80]">
                  Stage {IMPORT_WORKFLOW[activeStep].step} · {IMPORT_WORKFLOW[activeStep].title}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-slate-700">
                  {IMPORT_WORKFLOW[activeStep].detail}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Standalone Import Products Preview & Enquiry Form */}
        {!embedded && (
          <>
            <section className="border-t border-slate-200 bg-[#F5EFE6] px-6 py-16">
              <div className="mx-auto max-w-7xl">
                <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#244B80]">
                      Import Portfolio
                    </p>
                    <h2 className="font-editorial mt-2 text-3xl font-bold text-[#101C35]">
                      Featured Import-Eligible Commodities
                    </h2>
                  </div>
                  <Link
                    to="/products"
                    className="text-xs font-bold uppercase tracking-wider text-[#244B80] hover:underline"
                  >
                    View All {products.length} Products
                  </Link>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                  {importCatalog.slice(0, 4).map((item) => (
                    <Link
                      key={item.id}
                      to={`/products/${item.id}`}
                      className="group overflow-hidden rounded-2xl border border-[#E7DCCB] bg-white p-4 shadow-sm transition hover:-translate-y-1 hover:border-[#D6A84F] hover:shadow-md"
                    >
                      <div className="h-36 overflow-hidden rounded-xl bg-[#F5EFE6]">
                        {item.image ? (
                          <img
                            src={item.image}
                            alt={item.name}
                            loading="lazy"
                            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                          />
                        ) : (
                          <div className="flex h-full items-center justify-center text-xs text-slate-500">
                            Photo Pending Upload
                          </div>
                        )}
                      </div>
                      <p className="mt-3 text-[11px] font-bold uppercase tracking-wider text-[#244B80]">
                        {item.category}
                      </p>
                      <h3 className="mt-1 font-bold text-[#101C35]">{item.name}</h3>
                      <p className="mt-1 text-xs font-semibold text-[#B98B32]">
                        Packing: {item.packing}
                      </p>
                    </Link>
                  ))}
                </div>
              </div>
            </section>

            <section id="import-enquiry" className="bg-white px-6 py-20">
            <div className="mx-auto max-w-3xl rounded-3xl border border-slate-200 bg-[#F7F8FA] p-6 shadow-md sm:p-10">
              <h2 className="font-editorial text-3xl font-bold text-[#101C35]">
                Submit Import Sourcing Enquiry
              </h2>
              <p className="mt-2 text-sm text-slate-600">
                Receive matched supplier quotations within 24–48 business hours.
              </p>

              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="imp-name" className="mb-1 block text-xs font-semibold text-[#172033]">
                      Full Name *
                    </label>
                    <input
                      id="imp-name"
                      type="text"
                      value={enquiry.name}
                      onChange={(e) => setEnquiry((p) => ({ ...p, name: e.target.value }))}
                      required
                      className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm"
                    />
                  </div>
                  <div>
                    <label htmlFor="imp-email" className="mb-1 block text-xs font-semibold text-[#172033]">
                      Business Email *
                    </label>
                    <input
                      id="imp-email"
                      type="email"
                      value={enquiry.email}
                      onChange={(e) => setEnquiry((p) => ({ ...p, email: e.target.value }))}
                      required
                      className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm"
                    />
                  </div>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="imp-prod" className="mb-1 block text-xs font-semibold text-[#172033]">
                      Product / Commodity Required *
                    </label>
                    <input
                      id="imp-prod"
                      type="text"
                      value={enquiry.product}
                      onChange={(e) => setEnquiry((p) => ({ ...p, product: e.target.value }))}
                      required
                      className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm"
                    />
                  </div>
                  <div>
                    <label htmlFor="imp-orig" className="mb-1 block text-xs font-semibold text-[#172033]">
                      Preferred Origin Country
                    </label>
                    <input
                      id="imp-orig"
                      type="text"
                      value={enquiry.origin}
                      onChange={(e) => setEnquiry((p) => ({ ...p, origin: e.target.value }))}
                      className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm"
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="imp-notes" className="mb-1 block text-xs font-semibold text-[#172033]">
                    Specifications &amp; Target Port
                  </label>
                  <textarea
                    id="imp-notes"
                    rows={3}
                    value={enquiry.notes}
                    onChange={(e) => setEnquiry((p) => ({ ...p, notes: e.target.value }))}
                    className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm"
                  />
                </div>
                {status && (
                  <p role="status" className="rounded-xl bg-[#101C35] px-4 py-3 text-xs font-medium text-[#E4C076]">
                    {status}
                  </p>
                )}
                <MagneticButton type="submit" variant="gold">
                  Submit Import Request
                </MagneticButton>
              </form>
            </div>
          </section>
          </>
        )}
      </Wrapper>

      {!embedded && <Footer />}
    </>
  );
}

export default Import;
