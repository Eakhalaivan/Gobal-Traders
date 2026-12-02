import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowUpRight,
  Compass,
  FileCheck2,
  Globe2,
  PlaneTakeoff,
  SearchCheck,
  ShieldCheck,
  Ship,
  Truck,
} from "lucide-react";
import KVFreightServices from "../services/KVFreightServices";
import { AnimatedHeading, TiltCard3D } from "../common/MotionPrimitives";

gsap.registerPlugin(ScrollTrigger);

const TRADE_SERVICES = [
  {
    icon: Compass,
    title: "International Sourcing",
    description:
      "Locate audited global manufacturers matched to technical specs, MOQ targets, and landed unit costs.",
    to: "/import",
    tag: "Direct Factory",
  },
  {
    icon: Ship,
    title: "Import Management",
    description:
      "End-to-end supplier contracting, consolidation, customs brokerage, and port-to-warehouse coordination.",
    to: "/import",
    tag: "Inbound Trade",
  },
  {
    icon: PlaneTakeoff,
    title: "Export Management",
    description:
      "Connect finished goods with verified overseas distributors backed by export packaging and buyer vetting.",
    to: "/export",
    tag: "Outbound Growth",
  },
  {
    icon: SearchCheck,
    title: "Supplier Verification",
    description:
      "On-site factory audits, financial standing reviews, ISO certification validation, and compliance screening.",
    to: "/about",
    tag: "Zero Risk",
  },
  {
    icon: ShieldCheck,
    title: "Quality Inspection",
    description:
      "Pre-shipment AQL inspections, laboratory testing reports, and sealed container loading supervision.",
    to: "/import",
    tag: "ISO / SGS QA",
  },
  {
    icon: Truck,
    title: "Logistics & Freight",
    description:
      "Ocean FCL/LCL contracts, express air cargo lanes, bonded warehousing, and multi-modal inland trucking.",
    to: "/logistics",
    tag: "Ocean · Air · Land",
  },
  {
    icon: FileCheck2,
    title: "Customs Documentation",
    description:
      "Precision HS tariff classification, commercial invoices, Bills of Lading, and Certificate of Origin filing.",
    to: "/logistics",
    tag: "Compliance",
  },
  {
    icon: Globe2,
    title: "Global Distribution",
    description:
      "Regional fulfillment across Asia-Pacific, Europe, Middle East, and the Americas with milestone visibility.",
    to: "/#network",
    tag: "45+ Markets",
  },
];

function ServicesSection() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from(".service-card-item", {
        y: 34,
        opacity: 0,
        duration: 0.65,
        stagger: 0.08,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 78%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="services"
      ref={sectionRef}
      className="scroll-mt-20 bg-[#F7F8FA] text-[#172033]"
    >
      <div className="mx-auto max-w-7xl px-6 py-24">
        <div className="mx-auto mb-14 max-w-3xl">
          <AnimatedHeading
            align="center"
            eyebrow="Enterprise Capabilities"
            title="End-to-End International"
            accent="Trade Services"
            subtitle="Every pillar required to source, inspect, finance, clear customs, and deliver cargo seamlessly across continents."
          />
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {TRADE_SERVICES.map((service) => {
            const Icon = service.icon;
            return (
              <TiltCard3D
                key={service.title}
                className="service-card-item card-sheen h-full rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-[#D6A84F] hover:shadow-xl hover:shadow-[#101C35]/10"
              >
                <div className="flex h-full flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#101C35] text-[#D6A84F] shadow-sm transition-transform duration-300 group-hover:scale-105 group-hover:bg-[#244B80]">
                        <Icon size={22} aria-hidden="true" />
                      </span>
                      <span className="rounded-full bg-[#FBF4E4] px-2.5 py-1 text-[11px] font-semibold text-[#B98B32]">
                        {service.tag}
                      </span>
                    </div>

                    <h3 className="mt-5 text-lg font-bold text-[#101C35]">
                      {service.title}
                    </h3>

                    <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                      {service.description}
                    </p>
                  </div>

                  <Link
                    to={service.to}
                    className="mt-6 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#244B80] transition group-hover:text-[#B98B32]"
                  >
                    <span>Learn More</span>
                    <ArrowUpRight
                      size={15}
                      aria-hidden="true"
                      className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />
                  </Link>
                </div>
              </TiltCard3D>
            );
          })}
        </div>
      </div>

      {/* Scroll-Driven KV Freight Services Sequence */}
      <KVFreightServices />
    </section>
  );
}

export default ServicesSection;
