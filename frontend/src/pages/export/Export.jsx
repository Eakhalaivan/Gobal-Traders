
import { useState } from "react";

import {
  Globe,
  Ship,
  Package,
  Search,
  ClipboardCheck,
  Truck,
  FileText,
  ArrowRight,
  CheckCircle,
  Upload,
  Send,
  Headphones,
  ShieldCheck,
  Boxes,
  Plane,
} from "lucide-react";

import Navbar from "../../components/navigation/Navbar";
import Footer from "../../components/navigation/Footer";
import BackButton from "../../components/common/Button";

function Export({ embedded = false }) {
  const [formData, setFormData] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    product: "",
    category: "",
    quantity: "",
    destination: "",
    targetPrice: "",
    message: "",
    document: null,
  });

  const [status, setStatus] = useState("");

  // Handle form inputs
  const handleChange = (e) => {
    const { name, value, files } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: files ? files[0] : value,
    }));
  };

  // Submit export enquiry
  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("");

    try {
      // Backend API will be connected here.
      // Example: POST /api/enquiries/export

      console.log("Export enquiry:", formData);

      setStatus(
        "Your export enquiry has been prepared. Backend integration is required to submit it."
      );
    } catch (error) {
      setStatus("Unable to submit your enquiry. Please try again.");
    }
  };

  // Export services
  const services = [
    {
      icon: Globe,
      title: "Global Market Access",
      description:
        "Explore international markets and connect with potential buyers worldwide.",
    },
    {
      icon: Search,
      title: "Buyer Sourcing",
      description:
        "Identify potential international buyers for your products.",
    },
    {
      icon: ShieldCheck,
      title: "Quality Inspection",
      description:
        "Coordinate quality checks and product specifications before export.",
    },
    {
      icon: FileText,
      title: "Export Documentation",
      description:
        "Coordinate commercial invoices, packing lists and other trade documents.",
    },
    {
      icon: Ship,
      title: "Freight Forwarding",
      description:
        "Coordinate international cargo transportation and shipping.",
    },
    {
      icon: Headphones,
      title: "Export Assistance",
      description:
        "Get assistance throughout the export coordination process.",
    },
  ];

  // Export process
  const steps = [
    {
      number: "01",
      icon: ClipboardCheck,
      title: "Submit Your Enquiry",
      description:
        "Share your product details, quantity and export destination.",
    },
    {
      number: "02",
      icon: Search,
      title: "Requirement Review",
      description:
        "We review product availability and the buyer's requirements.",
    },
    {
      number: "03",
      icon: FileText,
      title: "Quotation Preparation",
      description:
        "Receive product pricing and estimated shipping information.",
    },
    {
      number: "04",
      icon: CheckCircle,
      title: "Order Confirmation",
      description:
        "Confirm the agreed quantity, pricing and commercial terms.",
    },
    {
      number: "05",
      icon: Ship,
      title: "Export & Shipping",
      description:
        "Coordinate export documentation, customs and cargo shipment.",
    },
    {
      number: "06",
      icon: Truck,
      title: "Final Delivery",
      description:
        "Monitor shipment progress and coordinate destination delivery.",
    },
  ];

  const Wrapper = embedded ? "div" : "main";

  return (
    <Wrapper id="export" className={embedded ? "bg-white text-gray-900" : "min-h-screen bg-white text-gray-900"}>
      {!embedded && <Navbar />}
      
     

      {/* ================= HERO SECTION ================= */}
      <section className="relative flex min-h-[600px] items-center overflow-hidden bg-slate-650">
        <div
          className="absolute inset-0 h-full w-full object-cover opacity-90"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1578575437130-527eed3abbec?w=1800')",
          }}
        />
    

        <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/80 to-transparent" />

        <div className="relative mx-auto w-full max-w-7xl px-6 py-24">
          <div className="max-w-3xl">
            
            <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-orange-400/40 bg-orange-500/10 px-4 py-2 text-sm font-medium text-orange-300">
              <Globe size={16} />
              GLOBAL EXPORT SOLUTIONS
            </span>

            <h1 className="mb-6 text-4xl font-bold leading-tight text-white md:text-6xl">
              Export Beyond
              <span className="block text-orange-400">
                Boundaries.
              </span>
            </h1>

            <p className="mb-8 max-w-2xl text-lg leading-8 text-gray-300">
              Expand your business internationally with global buyer
              connections, export documentation support, quality
              coordination and international logistics.
            </p>

            <div className="flex flex-wrap gap-4">
              <a
                href={embedded ? "#contact" : "#export-enquiry"}
                className="inline-flex items-center gap-2 rounded-lg bg-orange-500 px-7 py-4 font-semibold text-white transition hover:bg-orange-600"
              >
                Start Export Enquiry
                <ArrowRight size={18} />
              </a>

              <a
                href="#export-services"
                className="rounded-lg border border-white/40 px-7 py-4 font-semibold text-white transition hover:bg-white hover:text-gray-900"
              >
                Explore Services
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ================= INTRODUCTION ================= */}
      <section className="mx-auto grid max-w-7xl gap-12 px-6 py-24 md:grid-cols-2 md:items-center">
        <div>
          <span className="font-semibold uppercase tracking-widest text-orange-500">
            Expand Your Business
          </span>

          <h2 className="mt-4 text-3xl font-bold leading-tight md:text-4xl">
            Take Your Products to International Markets
          </h2>

          <p className="mt-6 leading-8 text-gray-600">
            GlobalTrade helps businesses explore export opportunities
            and coordinate international trade activities. We help
            connect product suppliers with potential buyers and
            coordinate the export journey.
          </p>

          <div className="mt-8 space-y-4">
            {[
              "International buyer connections",
              "Product and order coordination",
              "Export documentation assistance",
              "International shipping coordination",
            ].map((item) => (
              <div key={item} className="flex items-center gap-3">
                <CheckCircle
                  className="shrink-0 text-orange-500"
                  size={20}
                />
                <span className="text-gray-700">{item}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="overflow-hidden rounded-2xl shadow-xl">
          <img
            src="https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?w=1000"
            alt="International export cargo containers"
            className="h-[420px] w-full object-cover"
          />
        </div>
      </section>

      {/* ================= EXPORT SERVICES ================= */}
      <section
        id="export-services"
        className="bg-gray-50 px-6 py-24"
      >
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-16 max-w-2xl text-center">
            <span className="font-semibold uppercase tracking-widest text-orange-500">
              Our Expertise
            </span>

            <h2 className="mt-4 text-3xl font-bold md:text-4xl">
              Our Export Services
            </h2>

            <p className="mt-4 text-gray-600">
              Business support and logistics coordination for
              international export operations.
            </p>
          </div>

          <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => {
              const Icon = service.icon;

              return (
                <div
                  key={service.title}
                  className="group rounded-2xl border border-gray-200 bg-white p-8 transition duration-300 hover:-translate-y-2 hover:border-orange-400 hover:shadow-xl"
                >
                  <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-orange-50 text-orange-500 transition group-hover:bg-orange-500 group-hover:text-white">
                    <Icon size={28} />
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

      {/* ================= EXPORT PRODUCTS ================= */}
      <section className="mx-auto max-w-7xl px-6 py-24">
        <div className="mb-12 text-center">
          <span className="font-semibold uppercase tracking-widest text-orange-500">
            Product Categories
          </span>

          <h2 className="mt-4 text-3xl font-bold md:text-4xl">
            Products for Global Markets
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-gray-600">
            Explore product categories that can serve international
            market requirements. Actual availability depends on
            supplier confirmation.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              title: "Agricultural Products",
              image:
                "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=700",
              icon: Package,
            },
            {
              title: "Food Products",
              image:
                "https://images.unsplash.com/photo-1542838132-92c53300491e?w=700",
              icon: Boxes,
            },
            {
              title: "Textiles",
              image:
                "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=700",
              icon: Package,
            },
            {
              title: "Industrial Products",
              image:
                "https://images.unsplash.com/photo-1567789884554-0b844b597180?w=700",
              icon: Ship,
            },
          ].map((item) => (
            <div
              key={item.title}
              className="group relative h-72 overflow-hidden rounded-2xl"
            >
              <img
                src={item.image}
                alt={item.title}
                className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

              <div className="absolute bottom-0 p-6 text-white">
                <h3 className="text-xl font-bold">{item.title}</h3>
                <p className="mt-2 text-sm text-gray-200">
                  Explore export opportunities
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ================= EXPORT PROCESS ================= */}
      <section className="bg-gray-50 px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-16 text-center">
            <span className="font-semibold uppercase tracking-widest text-orange-500">
              Simple Process
            </span>

            <h2 className="mt-4 text-3xl font-bold md:text-4xl">
              How Our Export Process Works
            </h2>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {steps.map((step) => {
              const Icon = step.icon;

              return (
                <div
                  key={step.number}
                  className="rounded-2xl border border-gray-200 bg-white p-7 transition hover:border-orange-400 hover:shadow-lg"
                >
                  <div className="mb-5 flex items-center justify-between">
                    <span className="text-3xl font-bold text-orange-500">
                      {step.number}
                    </span>

                    <Icon size={30} className="text-gray-400" />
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
          {/* ================= EXPORT ENQUIRY FORM ================= */}
          <section
            id="export-enquiry"
            className="bg-slate-950 px-6 py-24"
          >
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2">
          <div className="text-white">
            <span className="font-semibold uppercase tracking-widest text-orange-400">
              International Business
            </span>

            <h2 className="mt-5 text-3xl font-bold leading-tight md:text-5xl">
              Ready to Export?
              <span className="block text-orange-400">
                Let's Connect.
              </span>
            </h2>

            <p className="mt-6 max-w-lg leading-8 text-gray-300">
              Tell us about your product and destination market.
              Our team can review your requirements and coordinate
              the next steps.
            </p>

            <div className="mt-10 space-y-6">
              <div className="flex items-center gap-4">
                <div className="rounded-lg bg-white/10 p-3 text-orange-400">
                  <Globe size={24} />
                </div>
                <div>
                  <h3 className="font-semibold">Global Markets</h3>
                  <p className="text-sm text-gray-400">
                    Explore international buyer opportunities.
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="rounded-lg bg-white/10 p-3 text-orange-400">
                  <Plane size={24} />
                </div>
                <div>
                  <h3 className="font-semibold">Export Coordination</h3>
                  <p className="text-sm text-gray-400">
                    Coordinate your international shipments.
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
              Export Enquiry Form
            </h3>

            <p className="mb-8 text-sm text-gray-500">
              Fields marked * are required.
            </p>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm font-semibold">
                  Buyer / Contact Name *
                </label>
                <input
                  required
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your name"
                  className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-orange-500"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold">
                  Company Name
                </label>
                <input
                  name="company"
                  value={formData.company}
                  onChange={handleChange}
                  placeholder="Company name"
                  className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-orange-500"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold">
                  Email Address *
                </label>
                <input
                  required
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="example@email.com"
                  className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-orange-500"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold">
                  Phone Number *
                </label>
                <input
                  required
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="Enter phone number"
                  className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-orange-500"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold">
                  Product Name *
                </label>
                <input
                  required
                  name="product"
                  value={formData.product}
                  onChange={handleChange}
                  placeholder="Product you want to export"
                  className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-orange-500"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold">
                  Product Category *
                </label>
                <select
                  required
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-orange-500"
                >
                  <option value="">Select category</option>
                  <option value="Agriculture">Agriculture</option>
                  <option value="Food Products">Food Products</option>
                  <option value="Textiles">Textiles</option>
                  <option value="Electronics">Electronics</option>
                  <option value="Machinery">Machinery</option>
                  <option value="Raw Materials">Raw Materials</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold">
                  Export Quantity *
                </label>
                <input
                  required
                  name="quantity"
                  value={formData.quantity}
                  onChange={handleChange}
                  placeholder="e.g. 1000 units"
                  className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-orange-500"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold">
                  Target Price (Optional)
                </label>
                <input
                  name="targetPrice"
                  value={formData.targetPrice}
                  onChange={handleChange}
                  placeholder="Enter target price and currency"
                  className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-orange-500"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="mb-2 block text-sm font-semibold">
                  Destination Country *
                </label>
                <input
                  required
                  name="destination"
                  value={formData.destination}
                  onChange={handleChange}
                  placeholder="Which country is the destination?"
                  className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-orange-500"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="mb-2 block text-sm font-semibold">
                  Additional Requirements
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows="4"
                  placeholder="Describe your product, specifications or export requirements..."
                  className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-orange-500"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="mb-2 block text-sm font-semibold">
                  Upload Requirement Document (Optional)
                </label>

                <label className="flex cursor-pointer items-center gap-3 rounded-lg border-2 border-dashed border-gray-300 p-5 transition hover:border-orange-500">
                  <Upload className="text-orange-500" />
                  <span className="text-sm text-gray-600">
                    {formData.document
                      ? formData.document.name
                      : "Choose a document (PDF, JPG, PNG)"}
                  </span>

                  <input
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
              <p className="mt-5 rounded-lg bg-blue-50 p-3 text-sm text-blue-700">
                {status}
              </p>
            )}

            <button
              type="submit"
              className="mt-7 flex w-full items-center justify-center gap-2 rounded-lg bg-orange-500 px-6 py-4 font-semibold text-white transition hover:bg-orange-600"
            >
              Submit Export Enquiry
              <Send size={18} />
            </button>
          </form>
        </div>
      </section>

      {/* ================= CTA ================= */}
      <section className="bg-orange-500 px-6 py-16 text-center text-white">
        <h2 className="text-3xl font-bold">
          Take Your Business Beyond Borders
        </h2>

        <p className="mx-auto mt-4 max-w-2xl text-orange-50">
          Connect with international markets and explore new
          export opportunities with GlobalTrade.
        </p>

        <a
          href="#export-enquiry"
          className="mt-7 inline-flex items-center gap-2 rounded-lg bg-white px-7 py-4 font-semibold text-orange-600 transition hover:bg-gray-100"
        >
          Start Exporting
          <ArrowRight size={18} />
        </a>
      </section>
        </>
      )}

      {!embedded && <Footer />}
    </Wrapper>
  );
}

export default Export;
