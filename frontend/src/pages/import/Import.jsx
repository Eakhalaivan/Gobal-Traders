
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
} from "lucide-react";

import Navbar from "../../components/navigation/Navbar";
import Footer from "../../components/navigation/Footer";
import BackButton from "../../components/common/Button";

function Import({ embedded = false }) {
  const [formData, setFormData] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    product: "",
    category: "",
    quantity: "",
    origin: "",
    destination: "",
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
      // Connect your backend API here.
      // Example: POST /api/enquiries/import

      console.log("Import enquiry:", formData);

      setStatus(
        "Your enquiry has been prepared. Connect the backend API to submit it."
      );
    } catch (error) {
      setStatus("Unable to submit your enquiry. Please try again.");
    }
  };

  const services = [
    {
      icon: Search,
      title: "Global Product Sourcing",
      description:
        "Find suitable products and suppliers from international markets.",
    },
    {
      icon: Globe,
      title: "Supplier Network",
      description:
        "Connect with potential suppliers and manufacturers worldwide.",
    },
    {
      icon: ShieldCheck,
      title: "Quality Inspection",
      description:
        "Coordinate product quality checks before shipment.",
    },
    {
      icon: FileText,
      title: "Import Documentation",
      description:
        "Get support coordinating invoices, packing lists and trade documents.",
    },
    {
      icon: Ship,
      title: "International Shipping",
      description:
        "Coordinate cargo transportation and freight forwarding.",
    },
    {
      icon: Headphones,
      title: "Import Assistance",
      description:
        "Receive support throughout the import process.",
    },
  ];

  const steps = [
    {
      number: "01",
      icon: ClipboardCheck,
      title: "Submit Requirement",
      description:
        "Tell us which products you need, the quantity and destination.",
    },
    {
      number: "02",
      icon: Search,
      title: "Supplier Sourcing",
      description:
        "We identify potential suppliers based on your requirements.",
    },
    {
      number: "03",
      icon: FileText,
      title: "Receive Quotation",
      description:
        "Review pricing, availability and estimated shipping costs.",
    },
    {
      number: "04",
      icon: CheckCircle,
      title: "Confirm Order",
      description:
        "Approve the quotation and proceed with the agreed terms.",
    },
    {
      number: "05",
      icon: Ship,
      title: "Shipping Process",
      description:
        "Coordinate shipment, documentation and customs requirements.",
    },
    {
      number: "06",
      icon: Truck,
      title: "Product Delivery",
      description:
        "Track shipment progress and coordinate final delivery.",
    },
  ];

  const Wrapper = embedded ? "div" : "main";

  return (
    <Wrapper id="import" className={embedded ? "bg-white text-gray-900" : "min-h-screen bg-white text-gray-900"}>
      {!embedded && <Navbar />}
      

      {/* HERO SECTION */}
      <section className="relative flex min-h-[600px] items-center overflow-hidden bg-slate-950">
        <div
          className="absolute inset-0 object-cover bg-center opacity-90"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?w=1800')",
          }}
        />

        <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/80 to-transparent" />

        <div className="relative mx-auto w-full max-w-7xl px-6 py-24">
          <div className="max-w-3xl">
            <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-orange-400/40 bg-orange-500/10 px-4 py-2 text-sm font-medium text-orange-300">
              <Globe size={16} />
              GLOBAL IMPORT SOLUTIONS
            </span>

            <h1 className="mb-6 text-4xl font-bold leading-tight text-white md:text-6xl">
              Import Products.
              <span className="block text-orange-400">
                Connect the World.
              </span>
            </h1>

            <p className="mb-8 max-w-2xl text-lg leading-8 text-gray-300">
              Simplify international sourcing with supplier connections,
              import coordination, documentation support and global
              logistics solutions.
            </p>

            <div className="flex flex-wrap gap-4">
              <a
                href={embedded ? "#contact" : "#import-enquiry"}
                className="inline-flex items-center gap-2 rounded-lg bg-orange-500 px-7 py-4 font-semibold text-white transition hover:bg-orange-600"
              >
                Request Import Quote
                <ArrowRight size={18} />
              </a>

              <a
                href="#import-services"
                className="rounded-lg border border-white/40 px-7 py-4 font-semibold text-white transition hover:bg-white hover:text-gray-900"
              >
                Explore Services
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="mx-auto grid max-w-7xl gap-12 px-6 py-24 md:grid-cols-2 md:items-center">
        <div>
          <span className="font-semibold uppercase tracking-widest text-orange-500">
            Import with Confidence
          </span>

          <h2 className="mt-4 text-3xl font-bold leading-tight md:text-4xl">
            Your Gateway to Global Product Sourcing
          </h2>

          <p className="mt-6 leading-8 text-gray-600">
            GlobalTrade helps businesses explore international sourcing
            opportunities and coordinate their import requirements.
            From supplier discovery to shipping coordination, we help
            simplify the process.
          </p>

          <div className="mt-8 space-y-4">
            {[
              "International supplier sourcing",
              "Quotation and order coordination",
              "Documentation assistance",
              "Shipping and delivery coordination",
            ].map((item) => (
              <div key={item} className="flex items-center gap-3">
                <CheckCircle className="shrink-0 text-orange-500" size={20} />
                <span className="text-gray-700">{item}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="overflow-hidden rounded-2xl shadow-xl">
          <img
            src="https://images.unsplash.com/photo-1578575437130-527eed3abbec?w=1000"
            alt="International cargo shipping containers"
            className="h-[420px] w-full object-cover"
          />
        </div>
      </section>

      {/* SERVICES */}
      <section id="import-services" className="bg-gray-50 px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-16 max-w-2xl text-center">
            <span className="font-semibold uppercase tracking-widest text-orange-500">
              What We Offer
            </span>

            <h2 className="mt-4 text-3xl font-bold md:text-4xl">
              Our Import Services
            </h2>

            <p className="mt-4 text-gray-600">
              Import support designed to simplify international trade
              operations.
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

      {/* IMPORT PROCESS */}
      <section className="mx-auto max-w-7xl px-6 py-24">
        <div className="mb-16 text-center">
          <span className="font-semibold uppercase tracking-widest text-orange-500">
            Simple Process
          </span>

          <h2 className="mt-4 text-3xl font-bold md:text-4xl">
            How Our Import Process Works
          </h2>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {steps.map((step) => {
            const Icon = step.icon;

            return (
              <div
                key={step.number}
                className="rounded-2xl border border-gray-200 p-7 transition hover:border-orange-400 hover:shadow-lg"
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
      </section>

      {!embedded && (
        <>
          {/* IMPORT ENQUIRY FORM */}
          <section
            id="import-enquiry"
            className="bg-slate-950 px-6 py-24"
          >
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2">
          <div className="text-white">
            <span className="font-semibold uppercase tracking-widest text-orange-400">
              Start Importing
            </span>

            <h2 className="mt-5 text-3xl font-bold leading-tight md:text-5xl">
              Tell Us What You
              <span className="block text-orange-400">
                Want to Import.
              </span>
            </h2>

            <p className="mt-6 max-w-lg leading-8 text-gray-300">
              Share your sourcing requirements with our team.
              Provide product details and destination information
              so we can review your enquiry.
            </p>

            <div className="mt-10 space-y-6">
              <div className="flex items-center gap-4">
                <div className="rounded-lg bg-white/10 p-3 text-orange-400">
                  <Globe size={24} />
                </div>
                <div>
                  <h3 className="font-semibold">Global Sourcing</h3>
                  <p className="text-sm text-gray-400">
                    Explore international suppliers.
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="rounded-lg bg-white/10 p-3 text-orange-400">
                  <Package size={24} />
                </div>
                <div>
                  <h3 className="font-semibold">Custom Requirements</h3>
                  <p className="text-sm text-gray-400">
                    Share your specific product needs.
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
              Import Enquiry Form
            </h3>

            <p className="mb-8 text-sm text-gray-500">
              Fields marked * are required.
            </p>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm font-semibold">
                  Full Name *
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
                  placeholder="What product do you need?"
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
                  Required Quantity *
                </label>
                <input
                  required
                  name="quantity"
                  value={formData.quantity}
                  onChange={handleChange}
                  placeholder="e.g. 500 units"
                  className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-orange-500"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold">
                  Country of Origin
                </label>
                <input
                  name="origin"
                  value={formData.origin}
                  onChange={handleChange}
                  placeholder="Supplier country"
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
                  placeholder="Where should we deliver?"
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
                  placeholder="Describe product specifications or other requirements..."
                  className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-orange-500"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="mb-2 block text-sm font-semibold">
                  Upload Product Specification (Optional)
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
              Submit Import Enquiry
              <Send size={18} />
            </button>
          </form>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-orange-500 px-6 py-16 text-center text-white">
        <h2 className="text-3xl font-bold">
          Ready to Start Your Import Journey?
        </h2>

        <p className="mx-auto mt-4 max-w-2xl text-orange-50">
          Share your requirements and explore international sourcing
          opportunities with GlobalTrade.
        </p>

        <a
          href="#import-enquiry"
          className="mt-7 inline-flex items-center gap-2 rounded-lg bg-white px-7 py-4 font-semibold text-orange-600 transition hover:bg-gray-100"
        >
          Request a Quote
          <ArrowRight size={18} />
        </a>
      </section>
        </>
      )}

      {!embedded && <Footer />}
    </Wrapper>
  );
}

export default Import;
