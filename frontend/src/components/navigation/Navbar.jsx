import { useEffect, useId, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Globe, Menu, X } from "lucide-react";
import { scrollToSection } from "../../utils/scrollToSection";

const SECTION_LINKS = [
  { name: "Home", sectionId: "home" },
  { name: "About", sectionId: "about" },
  { name: "Products", sectionId: "products" },
  { name: "Import", sectionId: "import" },
  { name: "Export", sectionId: "export" },
  { name: "Contact", sectionId: "contact" },
];

function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();
  const prefersReducedMotion = useReducedMotion();
  const mobileMenuId = useId();

  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const programmaticTargetRef = useRef(null);
  const programmaticTimerRef = useRef(0);

  const isHomeRoute = location.pathname === "/";

  const isHeroRoute =
    location.pathname === "/" ||
    location.pathname === "/about" ||
    location.pathname === "/import" ||
    location.pathname === "/export" ||
    location.pathname === "/global-trade";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Scroll-spy for single-page sections when on "/" (works reliably for tall sections)
  useEffect(() => {
    if (!isHomeRoute) return;

    const updateActiveSection = () => {
      if (programmaticTargetRef.current) {
        return;
      }

      const header = document.querySelector("header");
      const offset = (header ? header.offsetHeight : 80) + 100;

      let currentId = SECTION_LINKS[0].sectionId;
      let bestTop = -Infinity;
      for (const item of SECTION_LINKS) {
        const el = document.getElementById(item.sectionId);
        if (!el) continue;
        const top = el.getBoundingClientRect().top;
        if (top <= offset && top > bestTop) {
          bestTop = top;
          currentId = item.sectionId;
        }
      }
      setActiveSection(currentId);
    };

    updateActiveSection();
    window.addEventListener("scroll", updateActiveSection, { passive: true });
    window.addEventListener("resize", updateActiveSection, { passive: true });
    return () => {
      window.removeEventListener("scroll", updateActiveSection);
      window.removeEventListener("resize", updateActiveSection);
      if (programmaticTimerRef.current) {
        window.clearTimeout(programmaticTimerRef.current);
      }
    };
  }, [isHomeRoute]);

  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("keydown", handleEsc);
    return () => document.removeEventListener("keydown", handleEsc);
  }, []);

  const handleSectionNavigate = (e, sectionId) => {
    e.preventDefault();
    setMenuOpen(false);

    if (isHomeRoute && scrollToSection(sectionId)) {
      if (programmaticTimerRef.current) {
        window.clearTimeout(programmaticTimerRef.current);
      }
      programmaticTargetRef.current = sectionId;
      setActiveSection(sectionId);
      programmaticTimerRef.current = window.setTimeout(() => {
        programmaticTargetRef.current = null;
      }, 1150);
      return;
    }

    if (sectionId === "services") {
      navigate("/services");
      return;
    }

    navigate(sectionId === "home" ? "/" : `/#${sectionId}`);
  };

  const useSolidNavy = scrolled || !isHeroRoute;

  return (
    <>
      <motion.header
      initial={prefersReducedMotion ? false : { y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        useSolidNavy
          ? "border-b border-white/10 bg-[#101C35]/95 shadow-xl shadow-[#091122]/25 backdrop-blur-xl"
          : "border-b border-white/10 bg-[#101C35]/45 backdrop-blur-md"
      }`}
    >
      <a
        href="#main-content"
        className="visually-hidden rounded-lg bg-[#D6A84F] px-4 py-2 text-sm font-semibold text-[#101C35] focus:fixed focus:left-4 focus:top-4 focus:z-[80]"
      >
        Skip to main content
      </a>

      <nav aria-label="Primary" className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="flex h-20 items-center justify-between gap-4">
          {/* Logo */}
          <a
            href="#home"
            onClick={(e) => handleSectionNavigate(e, "home")}
            className="flex shrink-0 items-center gap-2.5 text-white"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#D6A84F]/40 bg-gradient-to-br from-[#244B80] to-[#101C35] text-[#D6A84F] shadow-md sm:h-10 sm:w-10">
              <Globe size={20} aria-hidden="true" />
            </span>
            <div>
              <span className="font-editorial block text-lg font-bold tracking-wide text-white min-[360px]:text-xl sm:text-2xl">
                Global<span className="text-[#D6A84F]">Trade</span>
              </span>
              <span className="block text-[8px] font-semibold uppercase tracking-[0.18em] text-slate-300 min-[360px]:text-[9px] min-[360px]:tracking-[0.26em]">
                Import &amp; Export
              </span>
            </div>
          </a>

          {/* Desktop Single-Page Navigation */}
          <ul className="hidden items-center gap-1 lg:flex">
            {SECTION_LINKS.map((link) => {
              const active = isHomeRoute
                ? activeSection === link.sectionId
                : location.pathname === `/${link.sectionId}`;
              return (
                <li key={link.sectionId} className="flex items-center">
                  <a
                    href={`#${link.sectionId}`}
                    aria-current={active ? "page" : undefined}
                    onClick={(e) => handleSectionNavigate(e, link.sectionId)}
                    className={`relative inline-flex items-center whitespace-nowrap px-3.5 py-2 text-sm font-medium transition-colors duration-200 ${
                      active ? "text-[#E4C076]" : "text-slate-100 hover:text-[#D6A84F]"
                    }`}
                  >
                    {link.name}
                    {active && (
                      <motion.span
                        layoutId="navbar-active-indicator"
                        transition={{ type: "spring", stiffness: 360, damping: 30 }}
                        className="absolute inset-x-3 bottom-0.5 h-0.5 rounded-full bg-[#D6A84F]"
                      />
                    )}
                  </a>
                </li>
              );
            })}
          </ul>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            aria-expanded={menuOpen}
            aria-controls={mobileMenuId}
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            onClick={() => setMenuOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-white/20 bg-white/10 text-white lg:hidden"
          >
            {menuOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          </button>
        </div>
      </nav>
      </motion.header>

      {/* Mobile Single-Page Drawer (rendered outside header so backdrop-blur/transform does not collapse fixed height) */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id={mobileMenuId}
            initial={prefersReducedMotion ? false : { opacity: 0, y: -14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -10 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-x-0 top-20 bottom-0 z-40 overflow-y-auto overscroll-contain bg-[#091122]/98 px-6 py-6 backdrop-blur-xl lg:hidden"
          >
            <div className="mx-auto flex max-w-md flex-col gap-2.5">
              {SECTION_LINKS.map((item) => {
                const active = isHomeRoute && activeSection === item.sectionId;
                return (
                  <a
                    key={item.sectionId}
                    href={`#${item.sectionId}`}
                    onClick={(e) => handleSectionNavigate(e, item.sectionId)}
                    className={`flex min-h-[46px] items-center justify-between rounded-xl border px-4 py-2.5 text-sm font-medium transition ${
                      active
                        ? "border-[#D6A84F] bg-[#244B80]/40 text-[#E4C076]"
                        : "border-white/10 bg-white/5 text-white"
                    }`}
                  >
                    <span>{item.name}</span>
                  </a>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export default Navbar;
