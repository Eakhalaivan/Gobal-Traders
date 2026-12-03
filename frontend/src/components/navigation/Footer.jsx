import { useLocation, useNavigate } from "react-router-dom";
import { Globe, Mail, MapPin, Phone } from "lucide-react";
import { scrollToSection } from "../../utils/scrollToSection";
import { GlowingRouteLines, RevealBlock } from "../common/MotionPrimitives";

const CURRENT_YEAR = new Date().getFullYear();

function Footer() {
  const location = useLocation();
  const navigate = useNavigate();

  const handleFooterNav = (e, sectionId) => {
    e.preventDefault();
    if (location.pathname === "/" && scrollToSection(sectionId)) {
      return;
    }
    navigate(sectionId === "home" ? "/" : `/#${sectionId}`);
  };

  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-[#091122] text-white">
      <GlowingRouteLines opacityClass="opacity-15" />
      <div className="relative z-10 mx-auto max-w-7xl px-6 py-16 md:px-10">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand Summary */}
          <RevealBlock delay={0}>
            <a
              href="#home"
              onClick={(e) => handleFooterNav(e, "home")}
              className="group inline-flex items-center gap-3"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#D6A84F]/40 bg-[#101C35] text-[#D6A84F] transition-transform duration-500 group-hover:rotate-12 group-hover:scale-105">
                <Globe size={24} aria-hidden="true" />
              </span>
              <div>
                <span className="font-editorial block text-2xl font-bold tracking-wide text-white">
                  Global<span className="text-[#D6A84F]">Trade</span>
                </span>
                <span className="block text-[10px] font-semibold uppercase tracking-[0.28em] text-slate-400">
                  Import &amp; Export
                </span>
              </div>
            </a>

            <p className="mt-5 text-sm leading-7 text-slate-300">
              International agricultural commodities, pulses, spices, edible
              oils, and packaged foods exported with standardized bulk packing.
            </p>
          </RevealBlock>

          {/* Smooth Scroll Navigation */}
          <RevealBlock delay={0.08}>
            <h3 className="text-xs font-bold uppercase tracking-[0.22em] text-[#D6A84F]">
              Quick Sections
            </h3>
            <ul className="mt-5 space-y-3 text-sm text-slate-300">
              <li>
                <a href="#home" onClick={(e) => handleFooterNav(e, "home")} className="link-gold-underline hover:text-[#D6A84F]">
                  Home
                </a>
              </li>
              <li>
                <a href="#about" onClick={(e) => handleFooterNav(e, "about")} className="link-gold-underline hover:text-[#D6A84F]">
                  About Us
                </a>
              </li>
              <li>
                <a href="#products" onClick={(e) => handleFooterNav(e, "products")} className="link-gold-underline hover:text-[#D6A84F]">
                  Product Catalogue
                </a>
              </li>
              <li>
                <a href="#maritime-voyage" onClick={(e) => handleFooterNav(e, "maritime-voyage")} className="link-gold-underline hover:text-[#D6A84F]">
                  Global Trade Network
                </a>
              </li>
            </ul>
          </RevealBlock>

          {/* Trade Operations */}
          <RevealBlock delay={0.14}>
            <h3 className="text-xs font-bold uppercase tracking-[0.22em] text-[#D6A84F]">
              Trade Operations
            </h3>
            <ul className="mt-5 space-y-3 text-sm text-slate-300">
              <li>
                <a href="#import" onClick={(e) => handleFooterNav(e, "import")} className="link-gold-underline hover:text-[#D6A84F]">
                  Import Solutions
                </a>
              </li>
              <li>
                <a href="#export" onClick={(e) => handleFooterNav(e, "export")} className="link-gold-underline hover:text-[#D6A84F]">
                  Export Solutions
                </a>
              </li>
              <li>
                <a href="#services" onClick={(e) => handleFooterNav(e, "services")} className="link-gold-underline hover:text-[#D6A84F]">
                  Freight &amp; Logistics Services
                </a>
              </li>
              <li>
                <a href="#why-choose-us" onClick={(e) => handleFooterNav(e, "why-choose-us")} className="link-gold-underline hover:text-[#D6A84F]">
                  Why Choose Us
                </a>
              </li>
            </ul>
          </RevealBlock>

          {/* Contact */}
          <RevealBlock delay={0.2}>
            <h3 className="text-xs font-bold uppercase tracking-[0.22em] text-[#D6A84F]">
              Global Desk
            </h3>
            <div className="mt-5 space-y-3.5 text-sm text-slate-300">
              <div className="flex items-start gap-2.5">
                <Mail size={17} className="mt-0.5 shrink-0 text-[#D6A84F]" aria-hidden="true" />
                <a href="mailto:globaltrade@gmail.com" className="link-gold-underline break-words hover:text-[#D6A84F]">
                  globaltrade@gmail.com
                </a>
              </div>
              <div className="flex items-start gap-2.5">
                <Phone size={17} className="mt-0.5 shrink-0 text-[#D6A84F]" aria-hidden="true" />
                <a href="tel:+919876543210" className="link-gold-underline hover:text-[#D6A84F]">
                  +91 98765 43210
                </a>
              </div>
              <div className="flex items-start gap-2.5">
                <MapPin size={17} className="mt-0.5 shrink-0 text-[#D6A84F]" aria-hidden="true" />
                <span>Chennai, Tamil Nadu, India</span>
              </div>
              <div className="pt-2 text-xs font-semibold text-[#E4C076]">
                <a
                  href="#contact"
                  onClick={(e) => handleFooterNav(e, "contact")}
                  className="link-gold-underline"
                >
                  Jump to Contact Enquiry Form
                </a>
              </div>
            </div>
          </RevealBlock>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-slate-400 md:flex-row">
          <p>© {CURRENT_YEAR} GlobalTrade. Frontend-only B2B Trading Platform.</p>
          <p className="text-center text-slate-400 md:text-right">
            All catalogue edits, enquiries, and wishlist selections are stored locally in this browser&apos;s{" "}
            <code>localStorage</code> and are not shared across users or devices.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
