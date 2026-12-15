import { useMemo, useRef, useState } from "react";
import { ArrowUpDown, ChevronDown, Package } from "lucide-react";
import { motion } from "framer-motion";
import { useTradeStore } from "../../hooks/useTradeStore";
import { smoothScrollTo } from "../../utils/scrollToSection";
import { AnimatedHeading, FloatingMotes } from "../common/MotionPrimitives";
import MagneticButton from "../common/MagneticButton";
import Pagination from "../common/Pagination";
import ProductGrid from "./ProductGrid";
import ProductSearch from "./ProductSearch";

const ITEMS_PER_PAGE = 8;

/**
 * Reusable interactive product catalogue component with search, category filtering,
 * sorting, animated card grid, and pagination. Used both inside Home (#products)
 * and on the standalone /products route.
 */
function ProductsCatalogue({
  id = "products",
  embedded = false,
  initialCategory = "All",
}) {
  const sectionRef = useRef(null);
  const { products, categories } = useTradeStore();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [sortBy, setSortBy] = useState("default");
  const [currentPage, setCurrentPage] = useState(1);

  const categoryTabs = useMemo(() => ["All", ...categories], [categories]);

  const filteredAndSorted = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = products.filter((item) => {
      const matchesSearch =
        !q ||
        item.name.toLowerCase().includes(q) ||
        (item.packing || "").toLowerCase().includes(q) ||
        (item.category || "").toLowerCase().includes(q) ||
        (item.description || "").toLowerCase().includes(q);
      const matchesCategory =
        selectedCategory === "All" || item.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });

    if (sortBy === "name-asc") {
      return [...list].sort((a, b) => a.name.localeCompare(b.name));
    }
    if (sortBy === "name-desc") {
      return [...list].sort((a, b) => b.name.localeCompare(a.name));
    }
    if (sortBy === "packing") {
      return [...list].sort((a, b) =>
        (a.packing || "").localeCompare(b.packing || "")
      );
    }
    return list;
  }, [products, searchQuery, selectedCategory, sortBy]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredAndSorted.length / ITEMS_PER_PAGE)
  );
  const safePage = Math.min(currentPage, totalPages);
  const paginatedProducts = filteredAndSorted.slice(
    (safePage - 1) * ITEMS_PER_PAGE,
    safePage * ITEMS_PER_PAGE
  );

  const handleReset = () => {
    setSearchQuery("");
    setSelectedCategory("All");
    setSortBy("default");
    setCurrentPage(1);
  };

  const handlePageChange = (page) => {
    setCurrentPage(page);
    window.requestAnimationFrame(() => {
      if (embedded && sectionRef.current) {
        if (window.__lenis) window.__lenis.resize();
        const header = document.querySelector("header") || document.querySelector("nav");
        const headerHeight = header ? header.offsetHeight : 80;
        const top = Math.max(
          0,
          window.scrollY + sectionRef.current.getBoundingClientRect().top - headerHeight + 24
        );
        smoothScrollTo(top);
      } else {
        smoothScrollTo(220);
      }
    });
  };

  return (
    <section
      id={id}
      ref={sectionRef}
      className={`scroll-mt-20 relative overflow-hidden ${
        embedded
          ? "bg-stone-50 px-6 pt-10 pb-20 text-[#172033] sm:pt-12 sm:pb-24"
          : "mx-auto max-w-7xl px-6 py-12 text-[#172033]"
      }`}
    >
      {embedded && <FloatingMotes tone="navy" />}

      <div className="relative z-10 mx-auto max-w-7xl">
        {embedded && (
          <div className="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <AnimatedHeading
                eyebrow={
                  <>
                    <Package size={15} className="text-[#D6A84F]" aria-hidden="true" />
                    Wholesale Export Catalogue
                  </>
                }
                title="Featured Commodities &"
                accent="Bulk Packing"
                subtitle="Pulses, spices, Basmati & Idli rice, edible oils, ghee, and packaged foods packed in export boxes, jute, and PP bags."
              />
            </div>

            <MagneticButton to="/products" variant="navy" className="w-fit shrink-0">
              View Full Catalogue ({products.length})
            </MagneticButton>
          </div>
        )}

        {/* Search + Sort Controls */}
        <div className="mb-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="w-full max-w-xl">
            <ProductSearch
              value={searchQuery}
              onChange={(val) => {
                setSearchQuery(val);
                setCurrentPage(1);
              }}
              onClear={() => {
                setSearchQuery("");
                setCurrentPage(1);
              }}
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 lg:justify-end">
            <div className="flex items-center gap-2.5">
              <label
                htmlFor={`catalog-sort-${id}`}
                className="inline-flex shrink-0 items-center gap-1.5 text-xs font-semibold text-[#101C35]"
              >
                <ArrowUpDown size={14} className="text-[#B98B32]" aria-hidden="true" />
                <span>Sort:</span>
              </label>
              <div className="relative inline-flex items-center">
                <select
                  id={`catalog-sort-${id}`}
                  value={sortBy}
                  onChange={(e) => {
                    setSortBy(e.target.value);
                    setCurrentPage(1);
                  }}
                  className="h-10 appearance-none rounded-xl border border-[#E7DCCB] bg-white pl-3.5 pr-9 text-xs font-semibold text-[#101C35] shadow-xs transition focus:border-[#D6A84F] focus:outline-none"
                >
                  <option value="default">Default Order</option>
                  <option value="name-asc">Product Name (A–Z)</option>
                  <option value="name-desc">Product Name (Z–A)</option>
                  <option value="packing">Packing Format</option>
                </select>
                <ChevronDown
                  size={14}
                  aria-hidden="true"
                  className="pointer-events-none absolute right-3 text-[#101C35]/70"
                />
              </div>
            </div>

            <p className="whitespace-nowrap text-xs font-semibold text-slate-600">
              Showing {paginatedProducts.length} of {filteredAndSorted.length} item(s)
            </p>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Product categories"
          className="mb-8 flex flex-wrap gap-2"
        >
          {categoryTabs.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                role="tab"
                aria-selected={active}
                type="button"
                onClick={() => {
                  setSelectedCategory(cat);
                  setCurrentPage(1);
                }}
                className={`relative cursor-pointer rounded-full px-4 py-2 text-xs font-bold transition ${
                  active
                    ? "text-[#101C35]"
                    : "border border-[#E7DCCB] bg-white text-[#172033] hover:border-[#D6A84F]"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId={`products-cat-pill-${id}`}
                    transition={{ type: "spring", stiffness: 360, damping: 28 }}
                    className="absolute inset-0 rounded-full bg-[#D6A84F] shadow-md shadow-[#D6A84F]/25"
                  />
                )}
                <span className="relative z-10">{cat}</span>
              </button>
            );
          })}
        </div>

        <ProductGrid products={paginatedProducts} onReset={handleReset} />

        <Pagination
          currentPage={safePage}
          totalPages={totalPages}
          onPageChange={handlePageChange}
        />
      </div>
    </section>
  );
}

export default ProductsCatalogue;
