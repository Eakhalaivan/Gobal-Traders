import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { ArrowUpDown, Globe } from "lucide-react";
import Navbar from "../../components/navigation/Navbar";
import Footer from "../../components/navigation/Footer";
import BackButton from "../../components/common/Button";
import ProductSearch from "../../components/products/ProductSearch";
import ProductGrid from "../../components/products/ProductGrid";
import Pagination from "../../components/common/Pagination";
import { useTradeStore } from "../../hooks/useTradeStore";

const ITEMS_PER_PAGE = 8;

function Products() {
  const [searchParams] = useSearchParams();
  const initialCat = searchParams.get("category") || "All";

  const { products, categories } = useTradeStore();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState(initialCat);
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
      return [...list].sort((a, b) => (a.packing || "").localeCompare(b.packing || ""));
    }
    return list;
  }, [products, searchQuery, selectedCategory, sortBy]);

  const totalPages = Math.max(1, Math.ceil(filteredAndSorted.length / ITEMS_PER_PAGE));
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

  return (
    <div className="min-h-screen bg-[#F5EFE6] text-[#172033]">
      <Navbar />

      <main id="main-content" className="pt-20">
        {/* Hero Header */}
        <section className="relative overflow-hidden bg-[#101C35] px-6 py-16 text-white">
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(214,168,79,0.18),transparent_50%)]"
          />
          <div className="relative mx-auto max-w-7xl">
            <BackButton to="/" label="Back to Home" className="mb-6" />

            <div className="max-w-3xl">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#D6A84F]/40 bg-[#D6A84F]/15 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-[#E4C076]">
                <Globe size={15} aria-hidden="true" />
                Complete Trade Product Catalogue
              </span>
              <h1 className="font-editorial mt-4 text-3xl font-bold sm:text-5xl">
                Global Trade Products
              </h1>
              <p className="mt-3 max-w-2xl text-slate-200">
                Search, filter by category, sort packing specifications, save to
                wishlist, or request bulk export quotations.
              </p>
            </div>
          </div>
        </section>

        {/* Controls + Grid */}
        <section className="mx-auto max-w-7xl px-6 py-12">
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

            <div className="flex flex-wrap items-center gap-3">
              <label htmlFor="catalog-sort" className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#101C35]">
                <ArrowUpDown size={14} className="text-[#B98B32]" aria-hidden="true" />
                Sort:
              </label>
              <select
                id="catalog-sort"
                value={sortBy}
                onChange={(e) => {
                  setSortBy(e.target.value);
                  setCurrentPage(1);
                }}
                className="rounded-xl border border-[#E7DCCB] bg-white px-3.5 py-2 text-xs font-semibold text-[#101C35]"
              >
                <option value="default">Default Order</option>
                <option value="name-asc">Product Name (A–Z)</option>
                <option value="name-desc">Product Name (Z–A)</option>
                <option value="packing">Packing Format</option>
              </select>

              <p className="text-xs font-semibold text-slate-600">
                Showing {paginatedProducts.length} of {filteredAndSorted.length} item(s)
              </p>
            </div>
          </div>

          {/* Category Filter Chips */}
          <div className="mb-8 flex flex-wrap gap-2">
            {categoryTabs.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    setSelectedCategory(cat);
                    setCurrentPage(1);
                  }}
                  className={`cursor-pointer rounded-full px-4 py-2 text-xs font-bold transition ${
                    active
                      ? "bg-[#101C35] text-[#D6A84F] shadow-sm"
                      : "border border-[#E7DCCB] bg-white text-[#172033] hover:border-[#D6A84F]"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          <ProductGrid products={paginatedProducts} onReset={handleReset} />

          <Pagination
            currentPage={safePage}
            totalPages={totalPages}
            onPageChange={(page) => {
              setCurrentPage(page);
              window.scrollTo({ top: 220, behavior: "smooth" });
            }}
          />
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default Products;
