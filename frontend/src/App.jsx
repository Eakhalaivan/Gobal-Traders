import { Suspense, lazy, useEffect } from "react";
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import { AnimatePresence, MotionConfig, motion, useReducedMotion } from "framer-motion";
import Home from "./pages/home/Home";
import About from "./pages/about/About";
import Import from "./pages/import/Import";
import Export from "./pages/export/Export";
import Contact from "./pages/contact/Contact";
import PageLoader from "./components/common/PageLoader";
import { ScrollProgressBar } from "./components/common/MotionPrimitives";
import SmoothScrollProvider from "./components/common/SmoothScrollProvider";
import { scrollToSection, smoothScrollTo } from "./utils/scrollToSection";

const Categories = lazy(() => import("./pages/categories/Categories"));
const Services = lazy(() => import("./pages/services/Services"));
const GlobalTrade = lazy(() => import("./pages/globalTrade/GlobalTrade"));
const BuyerEnquiry = lazy(() => import("./pages/enquiries/BuyerEnquiry"));
const SupplierEnquiry = lazy(() => import("./pages/enquiries/SupplierEnquiry"));
const Logistics = lazy(() => import("./pages/logistics/Logistics"));
const Products = lazy(() => import("./pages/products/Products"));
const ProductDetails = lazy(() => import("./pages/products/ProductDetails"));

function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const id = hash.replace(/^#/, "");
      if (!scrollToSection(id)) {
        const timer = setTimeout(() => scrollToSection(id), 80);
        return () => clearTimeout(timer);
      }
      return;
    }
    if (window.__lenis) {
      window.__lenis.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash]);
  return null;
}

function SpaceSectionScroll() {
  useEffect(() => {
    const isInteractiveElement = (el) => {
      if (!el || el === document.body || el === document.documentElement) return false;
      const tag = el.tagName;
      if (["INPUT", "TEXTAREA", "SELECT", "OPTION", "BUTTON"].includes(tag)) return true;
      if (el.isContentEditable) return true;
      const role = el.getAttribute?.("role");
      return ["button", "checkbox", "radio", "switch", "tab", "textbox", "combobox"].includes(role);
    };

    const handleKeyDown = (event) => {
      if (event.defaultPrevented || event.isComposing) return;
      if (event.code !== "Space" && event.key !== " ") return;
      if (event.ctrlKey || event.metaKey || event.altKey) return;
      if (isInteractiveElement(event.target) || isInteractiveElement(document.activeElement)) return;

      const sections = Array.from(document.querySelectorAll("section, footer")).filter(
        (el) => el.offsetHeight > 0
      );
      if (sections.length === 0) return;

      event.preventDefault();

      const header = document.querySelector("header") || document.querySelector("nav");
      const navOffset = header ? header.offsetHeight : 80;
      const tolerance = 16;

      let target = null;
      if (event.shiftKey) {
        const prevSections = sections.filter(
          (el) => el.getBoundingClientRect().top < navOffset - tolerance
        );
        target = prevSections[prevSections.length - 1] || null;
      } else {
        target =
          sections.find((el) => el.getBoundingClientRect().top > navOffset + tolerance) ||
          null;
      }

      if (!target) return;

      const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      smoothScrollTo(target, {
        offset: -navOffset,
        immediate: prefersReducedMotion,
      });
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return null;
}

function RouteFallback() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#101C35] text-white">
      <div className="text-center">
        <div className="mx-auto h-10 w-10 animate-spin rounded-full border-2 border-[#D6A84F] border-t-transparent" />
        <p className="mt-3 text-xs uppercase tracking-[0.25em] text-[#E4C076]">
          Loading GlobalTrade
        </p>
      </div>
    </div>
  );
}

function AnimatedRoutes() {
  const location = useLocation();
  const prefersReducedMotion = useReducedMotion();

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -10 }}
        transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
      >
        <Suspense fallback={<RouteFallback />}>
          <Routes location={location}>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/import" element={<Import />} />
            <Route path="/export" element={<Export />} />
            <Route path="/categories" element={<Categories />} />
            <Route path="/products" element={<Products />} />
            <Route path="/products/:id" element={<ProductDetails />} />
            <Route path="/services" element={<Services />} />
            <Route path="/global-trade" element={<GlobalTrade />} />
            <Route path="/buyer-enquiry" element={<BuyerEnquiry />} />
            <Route path="/supplier-enquiry" element={<SupplierEnquiry />} />
            <Route path="/logistics" element={<Logistics />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="*" element={<Home />} />
          </Routes>
        </Suspense>
      </motion.div>
    </AnimatePresence>
  );
}

function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <SmoothScrollProvider />
        <PageLoader />
        <ScrollProgressBar />
        <ScrollToTop />
        <SpaceSectionScroll />
        <AnimatedRoutes />
      </BrowserRouter>
    </MotionConfig>
  );
}

export default App;
