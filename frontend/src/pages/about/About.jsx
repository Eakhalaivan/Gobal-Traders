
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Globe,
  ShieldCheck,
  Handshake,
  PackageCheck,
  Ship,
  Plane,
  Truck,
  Headphones,
  Clock,
} from "lucide-react";

import Footer from "../../components/navigation/Footer";
import Navbar from "../../components/navigation/Navbar";

function About({ embedded = false }) {
  const values = [
    {
      icon: <Globe size={28} className="text-amber-700" />,
      title: "Global Connectivity",
      description:
        "We help connect businesses with international markets and create opportunities for cross-border trade.",
    },
    {
      icon: <ShieldCheck size={28} className="text-amber-700" />,
      title: "Quality & Reliability",
      description:
        "We emphasize quality, transparency, and dependable coordination throughout the trading process.",
    },
    {
      icon: <Handshake size={28} className="text-amber-700" />,
      title: "Trusted Partnerships",
      description:
        "We believe strong business relationships are built through communication, trust, and long-term collaboration.",
    },
    {
      icon: <PackageCheck size={28} className="text-amber-700" />,
      title: "Customer Commitment",
      description:
        "We focus on understanding business requirements and supporting customers with practical trade solutions.",
    },
  ];

  const services = [
    {
      icon: <Ship size={28} className="text-amber-700" />,
      title: "Import Services",
      description:
        "Support for sourcing products and coordinating international imports.",
    },
    {
      icon: <Plane size={28} className="text-amber-700" />,
      title: "Export Services",
      description:
        "Helping businesses reach international customers and explore new markets.",
    },
    {
      icon: <Truck size={28} className="text-amber-700" />,
      title: "Logistics & Shipping",
      description:
        "Shipment coordination and logistics support for global trade operations.",
    },
    {
      icon: <Headphones size={28} className="text-amber-700" />,
      title: "Business Support",
      description:
        "Responsive communication and assistance throughout the trade journey.",
    },
  ];

  const Wrapper = embedded ? "div" : "main";

  return (
    <>
      {!embedded && <Navbar />}

      <Wrapper id="about" className={embedded ? "bg-white text-gray-900" : "min-h-screen bg-white text-gray-900"}>
        

        {/* Hero Section */}
        <section className="relative flex min-h-[500px] items-center overflow-hidden bg-gray-950">
          <img
            src="https://images.unsplash.com/photo-1494412519320-aa613dfb7738?w=1800"
            alt="Global shipping containers and international trade"
            className="absolute inset-0 h-full w-full object-cover opacity-45"
          />

          <div className="relative z-10 mx-auto max-w-5xl px-6 py-24 text-center text-white">
            <span className="mb-4 inline-block text-xs font-semibold uppercase tracking-[6px] text-amber-300">
              About GlobalTrade
            </span>

            <h1 className="font-serif text-4xl font-normal leading-tight tracking-tight sm:text-6xl md:text-7xl">
              Connecting Businesses,
              <span className="block text-amber-400">
                Empowering Global Trade
              </span>
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-gray-200 sm:text-lg">
              Building international business opportunities through
              reliable import, export, and logistics solutions.
            </p>

            <div className="mt-8 flex flex-wrap justify-center gap-4">
              {embedded ? (
                <a
                  href="#import"
                  className="inline-flex items-center gap-2 rounded-sm bg-amber-400 px-8 py-3.5 text-sm font-semibold uppercase tracking-wider text-gray-950 transition hover:bg-amber-300"
                >
                  Explore Services
                  <ArrowRight size={16} />
                </a>
              ) : (
                <Link
                  to="/import"
                  className="inline-flex items-center gap-2 rounded-sm bg-amber-400 px-8 py-3.5 text-sm font-semibold uppercase tracking-wider text-gray-950 transition hover:bg-amber-300"
                >
                  Explore Services
                  <ArrowRight size={16} />
                </Link>
              )}
            </div>
          </div>
        </section>

        {/* Our Story */}
        <section className="bg-white px-6 py-24">
          <div className="mx-auto max-w-7xl">
            <div className="grid grid-cols-1 items-center gap-16 lg:grid-cols-2">

              {/* Image */}
              <div className="relative">
                <div className="overflow-hidden rounded-2xl shadow-xl">
                  <img
                    src="https://images.unsplash.com/photo-1578575437130-527eed3abbec?w=900"
                    alt="International cargo shipping operations"
                    className="h-[520px] w-full object-cover"
                  />
                </div>

                <div className="absolute -bottom-8 -right-6 hidden w-56 rounded-xl border border-amber-200 bg-amber-50 p-5 shadow-lg sm:block">
                  <Clock
                    className="mb-2 text-amber-700"
                    size={24}
                  />

                  <p className="text-xs font-semibold uppercase tracking-wider text-amber-800">
                    Our Commitment
                  </p>

                  <p className="mt-1 text-xs text-gray-600">
                    Supporting businesses with dependable global trade
                    coordination.
                  </p>
                </div>
              </div>

              {/* Content */}
              <div>
                <p className="text-xs font-semibold uppercase tracking-[5px] text-amber-700">
                  Our Story
                </p>

                <h2 className="mt-3 font-serif text-3xl leading-tight text-gray-900 sm:text-5xl">
                  Building Connections Across Global Markets
                </h2>

                <div className="mt-6 space-y-4 text-base leading-relaxed text-gray-600">
                  <p>
                    GlobalTrade was founded with a clear vision: to make
                    global trade simpler, more reliable, and accessible
                    to businesses of every size. We believe international
                    trade should create opportunities, strengthen
                    partnerships, and connect markets around the world.
                  </p>

                  <p>
                    We specialize in import and export services, helping
                    businesses source quality products, manage
                    international shipments, and navigate the complexities
                    of global commerce. From supplier coordination to
                    logistics support, we focus on delivering dependable
                    solutions at every stage.
                  </p>

                  <p>
                    With a commitment to transparency, quality, and
                    customer satisfaction, GlobalTrade builds lasting
                    business relationships across borders. Whether you
                    are expanding into new markets or sourcing products
                    internationally, we help move your business forward.
                  </p>
                </div>

                <div className="mt-8 border-l-2 border-amber-600 pl-4 italic text-gray-700">
                  "Connecting opportunities. Creating possibilities.
                  Moving businesses forward."
                </div>

                <Link
                  to="/contact"
                  className="mt-8 inline-flex items-center gap-2 font-semibold text-amber-700 transition hover:text-amber-900"
                >
                  Contact Our Team
                  <ArrowRight size={18} />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Global Trade Highlights */}
        <section className="bg-stone-900 px-6 py-16 text-white">
          <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 text-center md:grid-cols-4">

            {[
              { value: "01", label: "Import Solutions" },
              { value: "02", label: "Export Services" },
              { value: "03", label: "Logistics Support" },
              { value: "04", label: "Global Connections" },
            ].map((item) => (
              <div key={item.label} className="p-4">
                <p className="font-serif text-3xl font-bold text-amber-400 sm:text-5xl">
                  {item.value}
                </p>

                <p className="mt-2 text-xs uppercase tracking-wider text-gray-300 sm:text-sm">
                  {item.label}
                </p>
              </div>
            ))}

          </div>
        </section>

        {/* Our Values */}
        <section className="bg-stone-50 px-6 py-24">
          <div className="mx-auto max-w-7xl">

            <div className="mx-auto mb-16 max-w-2xl text-center">
              <p className="text-xs font-semibold uppercase tracking-[5px] text-amber-700">
                Our Core Values
              </p>

              <h2 className="mt-3 font-serif text-3xl sm:text-4xl">
                What Makes GlobalTrade Different
              </h2>

              <p className="mt-4 text-sm text-gray-600 sm:text-base">
                Our business principles focus on trust, quality,
                transparency, and meaningful international partnerships.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
              {values.map((item) => (
                <div
                  key={item.title}
                  className="flex flex-col items-start rounded-xl border border-stone-100 bg-white p-8 shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-lg"
                >
                  <div className="mb-5 rounded-xl bg-amber-50 p-3">
                    {item.icon}
                  </div>

                  <h3 className="font-serif text-xl font-medium text-gray-900">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-gray-600">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>

          </div>
        </section>

        {/* Our Services */}
        <section className="bg-white px-6 py-24">
          <div className="mx-auto max-w-7xl">

            <div className="mb-12 text-center">
              <p className="text-xs font-semibold uppercase tracking-[5px] text-amber-700">
                What We Do
              </p>

              <h2 className="mt-3 font-serif text-3xl sm:text-4xl">
                Our Global Trade Services
              </h2>

              <p className="mx-auto mt-4 max-w-2xl text-sm text-gray-600 sm:text-base">
                Explore our services designed to support businesses
                throughout their international trade journey.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {services.map((service) => (
                <div
                  key={service.title}
                  className="group rounded-xl border border-stone-200 bg-white p-8 transition duration-300 hover:-translate-y-2 hover:border-amber-300 hover:shadow-xl"
                >
                  <div className="mb-5 inline-flex rounded-xl bg-amber-50 p-3 transition group-hover:bg-amber-100">
                    {service.icon}
                  </div>

                  <h3 className="font-serif text-xl text-gray-900">
                    {service.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-gray-600">
                    {service.description}
                  </p>
                </div>
              ))}
            </div>

          </div>
        </section>

        {/* Image Showcase */}
        <section className="bg-stone-50 px-6 py-24">
          <div className="mx-auto max-w-7xl">

            <div className="mb-12 text-center">
              <p className="text-xs font-semibold uppercase tracking-[5px] text-amber-700">
                Global Operations
              </p>

              <h2 className="mt-3 font-serif text-3xl sm:text-4xl">
                Moving Trade Across Borders
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">

              <div className="group relative overflow-hidden rounded-xl">
                <img
                  src="https://images.unsplash.com/photo-1494412519320-aa613dfb7738?w=800"
                  alt="Cargo containers at a shipping port"
                  className="h-80 w-full object-cover transition duration-700 group-hover:scale-105"
                />

                <div className="absolute inset-0 flex items-end bg-gradient-to-t from-black/70 via-transparent to-transparent p-6">
                  <span className="font-serif text-lg text-white">
                    International Shipping
                  </span>
                </div>
              </div>

              <div className="group relative overflow-hidden rounded-xl">
                <img
                  src="https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?w=800"
                  alt="Global cargo transportation"
                  className="h-80 w-full object-cover transition duration-700 group-hover:scale-105"
                />

                <div className="absolute inset-0 flex items-end bg-gradient-to-t from-black/70 via-transparent to-transparent p-6">
                  <span className="font-serif text-lg text-white">
                    Logistics & Transportation
                  </span>
                </div>
              </div>

              <div className="group relative overflow-hidden rounded-xl">
                <img
                  src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800"
                  alt="International business collaboration"
                  className="h-80 w-full object-cover transition duration-700 group-hover:scale-105"
                />

                <div className="absolute inset-0 flex items-end bg-gradient-to-t from-black/70 via-transparent to-transparent p-6">
                  <span className="font-serif text-lg text-white">
                    Global Business Partnerships
                  </span>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* Why Choose Us */}
        <section className="border-t border-stone-200 bg-white px-6 py-20">
          <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">

            {[
              {
                icon: <Ship size={24} className="text-amber-700" />,
                title: "Import & Export",
                description: "Trade support for international business operations.",
              },
              {
                icon: <Truck size={24} className="text-amber-700" />,
                title: "Logistics Coordination",
                description: "Support with shipment and transportation coordination.",
              },
              {
                icon: <ShieldCheck size={24} className="text-amber-700" />,
                title: "Quality Focus",
                description: "A commitment to reliable service and transparent communication.",
              },
              {
                icon: <Headphones size={24} className="text-amber-700" />,
                title: "Customer Support",
                description: "Assistance throughout your global trade journey.",
              },
            ].map((item) => (
              <div key={item.title} className="flex items-start gap-4">
                <div className="shrink-0 rounded-lg border border-stone-200 bg-stone-50 p-3">
                  {item.icon}
                </div>

                <div>
                  <h4 className="text-sm font-semibold text-gray-900">
                    {item.title}
                  </h4>

                  <p className="mt-1 text-xs leading-relaxed text-gray-600">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}

          </div>
        </section>

        {/* Call To Action */}
        <section className="bg-gray-900 px-6 py-20 text-center text-white">
          <div className="mx-auto max-w-3xl">

            <h2 className="font-serif text-3xl font-light sm:text-5xl">
              Let's Build Your Global Business Together
            </h2>

            <p className="mt-4 text-sm leading-relaxed text-gray-300 sm:text-base">
              Looking to import products, expand your exports, or
              explore international business opportunities?
              Connect with GlobalTrade today.
            </p>

            <div className="mt-8 flex flex-wrap justify-center gap-4">
              {embedded ? (
                <>
                  <a
                    href="#import"
                    className="inline-flex items-center gap-2 rounded-sm bg-amber-400 px-8 py-3.5 text-sm font-semibold uppercase tracking-wider text-gray-950 transition hover:bg-amber-300"
                  >
                    Explore Services
                    <ArrowRight size={16} />
                  </a>

                  <a
                    href="#contact"
                    className="rounded-sm border border-white/60 px-8 py-3.5 text-sm font-semibold uppercase tracking-wider text-white transition hover:border-white hover:bg-white hover:text-black"
                  >
                    Get in Touch
                  </a>
                </>
              ) : (
                <>
                  <Link
                    to="/import"
                    className="inline-flex items-center gap-2 rounded-sm bg-amber-400 px-8 py-3.5 text-sm font-semibold uppercase tracking-wider text-gray-950 transition hover:bg-amber-300"
                  >
                    Explore Services
                    <ArrowRight size={16} />
                  </Link>

                  <Link
                    to="/contact"
                    className="rounded-sm border border-white/60 px-8 py-3.5 text-sm font-semibold uppercase tracking-wider text-white transition hover:border-white hover:bg-white hover:text-black"
                  >
                    Get in Touch
                  </Link>
                </>
              )}
            </div>
          </div>
        </section>

      </Wrapper>

      {!embedded && <Footer />}
    </>
  );
}

export default About;
