import { useEffect, useId, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Globe, Menu, X } from "lucide-react";
import { scrollToSection } from "../../utils/scrollToSection";

const SECTION_LINKS = [
  { name: "Home", sectionId: "home" },
  { name: "About", sectionId: "about" },
  { name: "Import", sectionId: "import" },
  { name: "Export", sectionId: "export" },
  { name: "Products", sectionId: "products" },
  { name: "Services", sectionId: "services" },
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

  // Scroll-spy for single-page sections when on "/"
  useEffect(() => {
    if (!isHomeRoute || typeof IntersectionObserver === "undefined") return;

    const observedElements = SECTION_LINKS.map((item) =>
      document.getElementById(item.sectionId)
    ).filter(Boolean);

    if (observedElements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: "-25% 0px -55% 0px",
        threshold: [0.1, 0.35, 0.6],
      }
    );

    observedElements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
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
      setActiveSection(sectionId);
      return;
    }

    navigate(sectionId === "home" ? "/" : `/#${sectionId}`);
  };

  const useSolidNavy = scrolled || !isHeroRoute;

  return (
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
            <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#D6A84F]/40 bg-gradient-to-br from-[#244B80] to-[#101C35] text-[#D6A84F] shadow-md">
              <Globe size={22} aria-hidden="true" />
            </span>
            <div>
              <span className="font-editorial block text-xl font-bold tracking-wide text-white sm:text-2xl">
                Global<span className="text-[#D6A84F]">Trade</span>
              </span>
              <span className="block text-[9px] font-semibold uppercase tracking-[0.26em] text-slate-300">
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
                <li key={link.sectionId}>
                  <a
                    href={`#${link.sectionId}`}
                    aria-current={active ? "page" : undefined}
                    onClick={(e) => handleSectionNavigate(e, link.sectionId)}
                    className={`relative inline-flex items-center px-3.5 py-2 text-sm font-medium transition-colors duration-200 ${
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

          {/* Desktop Right CTA */}
          <div className="hidden shrink-0 items-center gap-3 lg:flex">
            <Link
              to="/products"
              className="text-xs font-semibold uppercase tracking-wider text-slate-200 transition hover:text-[#D6A84F]"
            >
              Catalogue
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            aria-expanded={menuOpen}
            aria-controls={mobileMenuId}
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            onClick={() => setMenuOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-white/20 bg-white/10 text-white lg:hidden"
          >
            {menuOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          </button>
        </div>
      </nav>

      {/* Mobile Single-Page Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id={mobileMenuId}
            initial={prefersReducedMotion ? false : { opacity: 0, y: -14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -10 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-x-0 top-20 bottom-0 z-40 overflow-y-auto bg-[#091122]/98 px-6 py-6 backdrop-blur-xl lg:hidden"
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
    </motion.header>
  );
}

export default Navbar;
