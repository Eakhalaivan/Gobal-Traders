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
