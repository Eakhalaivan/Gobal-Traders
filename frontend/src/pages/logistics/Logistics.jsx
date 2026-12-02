import { useState } from "react";
import {
  Globe,
  Ship,
  Plane,
  Truck,
  Warehouse,
  Container,
  ClipboardCheck,
  MapPin,
  FileText,
  ArrowRight,
  CheckCircle,
  Upload,
  Send,
  ShieldCheck,
  Clock,
  Navigation,
} from "lucide-react";

import Navbar from "../../components/navigation/Navbar";
import Footer from "../../components/navigation/Footer";
import BackButton from "../../components/common/Button";
import CargoShipAnimation from "../../components/logistics/CargoShipAnimation";

function Logistics({ embedded = false }) {
  const [formData, setFormData] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    mode: "",
    cargoType: "",
    weight: "",
    originPort: "",
    destinationPort: "",
    incoterm: "",
    message: "",
    document: null,
  });

  const [status, setStatus] = useState("");

  const handleChange = (e) => {
    const { name, value, files } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: files ? files[0] : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("");

    try {
      // Backend API will be connected here.
      // Example: POST /api/enquiries/logistics
      setStatus(
        "Your logistics & freight enquiry has been prepared. Connect the backend API to submit it."
      );
    } catch {
      setStatus("Unable to submit your enquiry. Please try again.");
    }
  };

  const services = [
    {
      icon: Ship,
      title: "Ocean Freight (FCL & LCL)",
      description:
        "Contracted full-container and consolidated ocean shipping across 140+ international maritime port hubs.",
    },
    {
      icon: Plane,
      title: "Priority Air Cargo",
      description:
        "Express airport-to-airport and door-to-door air freight for time-critical machinery, electronics, and pharma.",
    },
    {
      icon: Truck,
      title: "Inland Drayage & Haulage",
      description:
        "Seamless port pickup, cross-border trucking, and bonded rail intermodal transport to final warehouse.",
    },
    {
      icon: Warehouse,
      title: "Bonded Warehousing",
      description:
        "Temperature-controlled storage, palletization, container stuffing, and regional distribution hubs.",
    },
    {
      icon: FileText,
      title: "Customs Brokerage",
      description:
        "Pre-arrival customs filings, HS tariff verification, Bills of Lading, and port release coordination.",
    },
    {
      icon: Navigation,
      title: "Live Milestone Tracking",
      description:
        "Real-time vessel AIS updates, terminal gate-in/out alerts, and proof of delivery visibility.",
    },
  ];

  const freightModes = [
    {
      title: "Ocean Container Shipping",
      subtitle: "20ft GP · 40ft HQ · Reefer",
      image:
        "https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?w=800",
    },
    {
      title: "International Air Freight",
      subtitle: "Express & Consolidated Air Cargo",
      image:
        "https://images.unsplash.com/photo-1570710891163-6d3b5c47248b?w=800",
    },
    {
      title: "Port Terminal & Customs",
      subtitle: "Automated Pre-Arrival Clearance",
      image:
        "https://images.unsplash.com/photo-1578575437130-527eed3abbec?w=800",
    },
    {
      title: "Warehousing & Final Mile",
      subtitle: "Bonded Storage & Fleet Delivery",
      image:
        "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=800",
    },
  ];

  const steps = [
    {
      number: "01",
      icon: ClipboardCheck,
      title: "Request Freight Quote",
      description:
        "Share origin port, destination, cargo dimensions, and target Incoterms.",
    },
    {
      number: "02",
      icon: Container,
      title: "Select Carrier & Route",
      description:
        "Compare transit times, vessel sailings, and landed freight costs.",
    },
    {
      number: "03",
      icon: FileText,
      title: "Customs & Documentation",
      description:
        "Verify Commercial Invoices, Packing Lists, and Master Bills of Lading.",
    },
    {
      number: "04",
      icon: Ship,
      title: "Origin Pickup & Dispatch",
      description:
        "Coordinate factory loading, container sealing, and port gate-in.",
    },
    {
      number: "05",
      icon: ShieldCheck,
      title: "Transit & Port Clearance",
      description:
        "Monitor vessel progress and clear destination customs smoothly.",
    },
    {
      number: "06",
      icon: Truck,
      title: "Warehouse Delivery",
      description:
        "Complete final-mile drayage and signed Proof of Delivery (POD).",
    },
  ];

  const Wrapper = embedded ? "div" : "main";

  return (
    <div id="logistics" className={embedded ? "bg-white text-[#172033]" : "min-h-screen bg-white text-[#172033]"}>
      {!embedded && <Navbar />}

      <Wrapper id={!embedded ? "main-content" : undefined} className={!embedded ? "pt-20" : undefined}>
        {/* ================= HERO SECTION ================= */}
        <section className="relative flex min-h-[540px] items-center overflow-hidden bg-[#101C35]">
          <div
            className="absolute inset-0 h-full w-full bg-cover bg-center opacity-50"
            style={{
              backgroundImage:
                "url('https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=1800')",
            }}
          />

          <div className="absolute inset-0 bg-gradient-to-r from-[#091122] via-[#101C35]/85 to-transparent" />

          <div className="relative mx-auto w-full max-w-7xl px-6 py-24">
            <div className="max-w-3xl">
              {!embedded && <BackButton to="/" label="Back to Home" className="mb-6" />}
              <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#D6A84F]/40 bg-[#D6A84F]/15 px-4 py-2 text-xs font-semibold uppercase tracking-widest text-[#E4C076]">
                <Globe size={15} aria-hidden="true" />
                GLOBAL LOGISTICS &amp; FREIGHT
              </span>

              {embedded ? (
                <h2 className="font-editorial mb-6 text-4xl font-bold leading-tight text-white md:text-6xl">
                  Seamless Cargo
                  <span className="block text-[#D6A84F]">
                    Across Every Corridor.
                  </span>
                </h2>
              ) : (
                <h1 className="font-editorial mb-6 text-4xl font-bold leading-tight text-white md:text-6xl">
                  Seamless Cargo
                  <span className="block text-[#D6A84F]">
                    Across Every Corridor.
                  </span>
                </h1>
              )}

              <p className="mb-8 max-w-2xl text-lg leading-8 text-slate-200">
                Coordinate ocean FCL/LCL shipping, priority air freight,
                bonded warehousing, and customs clearance with end-to-end
                shipment milestone visibility.
              </p>

              <div className="flex flex-wrap gap-4">
                <a
                  href={embedded ? "#contact" : "#logistics-enquiry"}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#D6A84F] px-7 py-3.5 text-sm font-semibold text-[#101C35] transition hover:bg-[#E4C076]"
                >
                  Request Freight Quote
                  <ArrowRight size={18} aria-hidden="true" />
                </a>

                <a
                  href="#logistics-services"
                  className="rounded-xl border border-white/35 px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-white hover:text-[#101C35]"
                >
                  Explore Logistics Services
                </a>
              </div>
            </div>
          </div>
        </section>

        <CargoShipAnimation id="logistics-voyage" />

        {/* ================= INTRODUCTION ================= */}
        <section className="mx-auto grid max-w-7xl gap-12 px-6 py-24 md:grid-cols-2 md:items-center">
          <div>
            <span className="font-semibold uppercase tracking-widest text-blue-600">
              Multi-Modal Freight Network
            </span>

            <h2 className="mt-4 text-3xl font-bold leading-tight md:text-4xl">
              Reliable International Shipping From Factory to Final Port
            </h2>

            <p className="mt-6 leading-8 text-gray-600">
              GlobalTrade coordinates trusted ocean carriers, air cargo hubs,
              and licensed customs brokers so your shipments clear borders
              predictably and arrive on schedule.
            </p>

            <div className="mt-8 space-y-4">
              {[
                "Contracted FCL, LCL, and priority air cargo capacity",
                "Pre-arrival customs clearance & HS code compliance",
                "Real-time vessel AIS and terminal milestone tracking",
                "All-risk marine cargo insurance & bonded warehousing",
              ].map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <CheckCircle
                    className="shrink-0 text-blue-600"
                    size={20}
                    aria-hidden="true"
                  />
                  <span className="text-gray-700">{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="overflow-hidden rounded-2xl shadow-xl">
            <img
              src="https://images.unsplash.com/photo-1578575437130-527eed3abbec?w=1000"
              alt="Container port cranes loading international cargo ships"
              className="h-[420px] w-full object-cover"
            />
          </div>
        </section>

        {/* ================= LOGISTICS SERVICES ================= */}
        <section
          id="logistics-services"
          className="bg-gray-50 px-6 py-24"
        >
          <div className="mx-auto max-w-7xl">
            <div className="mx-auto mb-16 max-w-2xl text-center">
              <span className="font-semibold uppercase tracking-widest text-blue-600">
                Freight Capabilities
              </span>

              <h2 className="mt-4 text-3xl font-bold md:text-4xl">
                Our Logistics &amp; Shipping Services
              </h2>

              <p className="mt-4 text-gray-600">
                Integrated sea, air, inland haulage, and customs coordination
                built for B2B importers and exporters.
              </p>
            </div>

            <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
              {services.map((service) => {
                const Icon = service.icon;

                return (
                  <div
                    key={service.title}
                    className="group rounded-2xl border border-gray-200 bg-white p-8 transition duration-300 hover:-translate-y-2 hover:border-blue-500 hover:shadow-xl"
                  >
                    <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-blue-50 text-blue-600 transition group-hover:bg-blue-600 group-hover:text-white">
                      <Icon size={28} aria-hidden="true" />
                    </div>

                    <h3 className="mb-3 text-xl font-bold">
                      {service.title}
                    </h3>

                    <p className="leading-7 text-gray-600">
                      {service.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ================= FREIGHT MODES ================= */}
        <section className="mx-auto max-w-7xl px-6 py-24">
          <div className="mb-12 text-center">
            <span className="font-semibold uppercase tracking-widest text-blue-600">
              Global Corridors
            </span>

            <h2 className="mt-4 text-3xl font-bold md:text-4xl">
              Multi-Modal Transport Solutions
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-gray-600">
              Select the right balance of transit speed, container capacity,
              and landed cost for every international consignment.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {freightModes.map((mode) => (
              <div
                key={mode.title}
                className="group relative h-72 overflow-hidden rounded-2xl"
              >
                <img
                  src={mode.image}
                  alt={mode.title}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />

                <div className="absolute bottom-0 p-6 text-white">
                  <h3 className="text-xl font-bold">{mode.title}</h3>
                  <p className="mt-2 text-sm text-gray-200">
                    {mode.subtitle}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ================= SHIPMENT PROCESS ================= */}
        <section className="bg-gray-50 px-6 py-24">
          <div className="mx-auto max-w-7xl">
            <div className="mb-16 text-center">
              <span className="font-semibold uppercase tracking-widest text-blue-600">
                End-to-End Workflow
              </span>

              <h2 className="mt-4 text-3xl font-bold md:text-4xl">
                How GlobalTrade Logistics Works
              </h2>
            </div>

            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {steps.map((step) => {
                const Icon = step.icon;

                return (
                  <div
                    key={step.number}
                    className="rounded-2xl border border-gray-200 bg-white p-7 transition hover:border-blue-500 hover:shadow-lg"
                  >
                    <div className="mb-5 flex items-center justify-between">
                      <span className="text-3xl font-bold text-blue-600">
                        {step.number}
                      </span>

                      <Icon size={30} className="text-gray-400" aria-hidden="true" />
                    </div>

                    <h3 className="mb-3 text-xl font-bold">
                      {step.title}
                    </h3>

                    <p className="leading-7 text-gray-600">
                      {step.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {!embedded && (
          <>
            {/* ================= LOGISTICS ENQUIRY FORM ================= */}
            <section
              id="logistics-enquiry"
              className="bg-slate-950 px-6 py-24"
            >
          <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2">
            <div className="text-white">
              <span className="font-semibold uppercase tracking-widest text-sky-400">
                Freight Coordination Desk
              </span>

              <h2 className="mt-5 text-3xl font-bold leading-tight md:text-5xl">
                Need Freight Capacity?
                <span className="block text-sky-400">
                  Book Your Lane.
                </span>
              </h2>

              <p className="mt-6 max-w-lg leading-8 text-gray-300">
                Share your origin port, destination hub, cargo weight, and
                preferred transport mode. Our logistics coordinators will
                prepare a tailored routing and clearance plan.
              </p>

              <div className="mt-10 space-y-6">
                <div className="flex items-center gap-4">
                  <div className="rounded-lg bg-white/10 p-3 text-sky-400">
                    <Clock size={24} aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-semibold">98.4% On-Time Port SLA</h3>
                    <p className="text-sm text-gray-400">
                      Proactive customs &amp; schedule exception monitoring.
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="rounded-lg bg-white/10 p-3 text-sky-400">
                    <MapPin size={24} aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-semibold">142 Connected Countries</h3>
                    <p className="text-sm text-gray-400">
                      Major ocean ports and international air cargo terminals.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <form
              onSubmit={handleSubmit}
              className="rounded-2xl bg-white p-6 shadow-2xl md:p-9"
            >
              <h3 className="mb-2 text-2xl font-bold">
                Freight &amp; Logistics Quote Form
              </h3>

              <p className="mb-8 text-sm text-gray-500">
                Fields marked * are required.
              </p>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="log-name" className="mb-2 block text-sm font-semibold">
                    Contact Name *
                  </label>
                  <input
                    id="log-name"
                    required
                    name="name"
                    autoComplete="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your name"
                    className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-blue-600"
                  />
                </div>

                <div>
                  <label htmlFor="log-company" className="mb-2 block text-sm font-semibold">
                    Company Name
                  </label>
                  <input
                    id="log-company"
                    name="company"
                    autoComplete="organization"
                    value={formData.company}
                    onChange={handleChange}
                    placeholder="Company name"
                    className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-blue-600"
                  />
                </div>

                <div>
                  <label htmlFor="log-email" className="mb-2 block text-sm font-semibold">
                    Email Address *
                  </label>
                  <input
                    id="log-email"
                    required
                    type="email"
                    name="email"
                    autoComplete="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="example@company.com"
                    className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-blue-600"
                  />
                </div>

                <div>
                  <label htmlFor="log-phone" className="mb-2 block text-sm font-semibold">
                    Phone Number *
                  </label>
                  <input
                    id="log-phone"
                    required
                    type="tel"
                    name="phone"
                    autoComplete="tel"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="Enter phone number"
                    className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-blue-600"
                  />
                </div>

                <div>
                  <label htmlFor="log-mode" className="mb-2 block text-sm font-semibold">
                    Freight Mode *
                  </label>
                  <select
                    id="log-mode"
                    required
                    name="mode"
                    value={formData.mode}
                    onChange={handleChange}
                    className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-blue-600"
                  >
                    <option value="">Select mode</option>
                    <option value="Ocean FCL">Ocean Freight (FCL)</option>
                    <option value="Ocean LCL">Ocean Freight (LCL)</option>
                    <option value="Air Freight">Priority Air Cargo</option>
                    <option value="Inland Trucking">Inland Trucking / Rail</option>
                    <option value="Customs & Warehousing">Customs &amp; Warehousing</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="log-incoterm" className="mb-2 block text-sm font-semibold">
                    Incoterms®
                  </label>
                  <select
                    id="log-incoterm"
                    name="incoterm"
                    value={formData.incoterm}
                    onChange={handleChange}
                    className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-blue-600"
                  >
                    <option value="">Select Incoterm</option>
                    <option value="FOB">FOB — Free On Board</option>
                    <option value="CIF">CIF — Cost, Insurance &amp; Freight</option>
                    <option value="EXW">EXW — Ex Works</option>
                    <option value="DAP">DAP — Delivered at Place</option>
                    <option value="DDP">DDP — Delivered Duty Paid</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="log-cargo" className="mb-2 block text-sm font-semibold">
                    Cargo / Commodity *
                  </label>
                  <input
                    id="log-cargo"
                    required
                    name="cargoType"
                    value={formData.cargoType}
                    onChange={handleChange}
                    placeholder="e.g. CNC Machinery, Textiles"
                    className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-blue-600"
                  />
                </div>

                <div>
                  <label htmlFor="log-weight" className="mb-2 block text-sm font-semibold">
                    Total Weight / Volume *
                  </label>
                  <input
                    id="log-weight"
                    required
                    name="weight"
                    value={formData.weight}
                    onChange={handleChange}
                    placeholder="e.g. 12,500 kg / 1×40ft HQ"
                    className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-blue-600"
                  />
                </div>

                <div>
                  <label htmlFor="log-origin" className="mb-2 block text-sm font-semibold">
                    Origin Port / City *
                  </label>
                  <input
                    id="log-origin"
                    required
                    name="originPort"
                    value={formData.originPort}
                    onChange={handleChange}
                    placeholder="e.g. Nhava Sheva, IN"
                    className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-blue-600"
                  />
                </div>

                <div>
                  <label htmlFor="log-dest" className="mb-2 block text-sm font-semibold">
                    Destination Port / City *
                  </label>
                  <input
                    id="log-dest"
                    required
                    name="destinationPort"
                    value={formData.destinationPort}
                    onChange={handleChange}
                    placeholder="e.g. Rotterdam, NL"
                    className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-blue-600"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label htmlFor="log-message" className="mb-2 block text-sm font-semibold">
                    Shipping Instructions
                  </label>
                  <textarea
                    id="log-message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows="4"
                    placeholder="Describe container needs, hazardous/reefer requirements, or target ETD..."
                    className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-blue-600"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label htmlFor="log-document" className="mb-2 block text-sm font-semibold">
                    Upload Packing List / Specification (Optional)
                  </label>

                  <label
                    htmlFor="log-document"
                    className="flex cursor-pointer items-center gap-3 rounded-lg border-2 border-dashed border-gray-300 p-5 transition hover:border-blue-600"
                  >
                    <Upload className="text-blue-600" aria-hidden="true" />
                    <span className="text-sm text-gray-600">
                      {formData.document
                        ? formData.document.name
                        : "Choose a document (PDF, JPG, PNG)"}
                    </span>

                    <input
                      id="log-document"
                      type="file"
                      name="document"
                      accept=".pdf,.jpg,.jpeg,.png"
                      onChange={handleChange}
                      className="hidden"
                    />
                  </label>
                </div>
              </div>

              {status && (
                <p role="status" className="mt-5 rounded-lg bg-blue-50 p-3 text-sm text-blue-700">
                  {status}
                </p>
              )}

              <button
                type="submit"
                className="mt-7 flex w-full items-center justify-center gap-2 rounded-lg bg-blue-600 px-6 py-4 font-semibold text-white transition hover:bg-blue-700"
              >
                Submit Logistics Enquiry
                <Send size={18} aria-hidden="true" />
              </button>
            </form>
          </div>
        </section>

        {/* ================= CTA ================= */}
        <section className="bg-blue-600 px-6 py-16 text-center text-white">
          <h2 className="text-3xl font-bold">
            Move International Cargo With Confidence
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-blue-100">
            Coordinate ocean freight, air cargo, and customs clearance across
            142 countries with GlobalTrade.
          </p>

          <a
            href="#logistics-enquiry"
            className="mt-7 inline-flex items-center gap-2 rounded-lg bg-white px-7 py-4 font-semibold text-blue-700 transition hover:bg-gray-100"
          >
            Request Freight Quote
            <ArrowRight size={18} aria-hidden="true" />
          </a>
        </section>
          </>
        )}
      </Wrapper>

      {!embedded && <Footer />}
    </div>
  );
}

export default Logistics;
