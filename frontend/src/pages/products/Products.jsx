/**import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import { Globe, ShoppingBag } from "lucide-react";
import Navbar from "../../components/navigation/Navbar";
import Footer from "../../components/navigation/Footer";
import BackButton from "../../components/common/Button";
import ProductSearch from "../../components/products/ProductSearch";
import ProductFilter from "../../components/products/ProductFilter";
import ProductGrid from "../../components/products/ProductGrid";
import {
  PRODUCTS_DATA,
  PRODUCT_CATEGORIES,
  PRODUCT_ORIGINS,
} from "./productsData";

function Products() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedOrigin, setSelectedOrigin] = useState("All");

  const cartItems = useSelector((state) => state.cart.items);
  const cartCount = cartItems.reduce(
    (total, item) => total + (item.quantity || 1),
    0
  );

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return PRODUCTS_DATA.filter((item) => {
      const matchesSearch =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.hsCode.toLowerCase().includes(q) ||
        item.supplier.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.origin.toLowerCase().includes(q);
      const matchesCategory =
        selectedCategory === "All" || item.category === selectedCategory;
      const matchesOrigin =
        selectedOrigin === "All" || item.origin === selectedOrigin;
      return matchesSearch && matchesCategory && matchesOrigin;
    });
  }, [searchQuery, selectedCategory, selectedOrigin]);

  const handleReset = () => {
    setSearchQuery("");
    setSelectedCategory("All");
    setSelectedOrigin("All");
  };

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      <Navbar />

      <main>
        {/* Hero Header }/*
        <section className="relative overflow-hidden bg-slate-950 px-6 py-16 text-white">
          <div
            className="absolute inset-0 bg-cover bg-center opacity-25"
            style={{
              backgroundImage:
                "url('https://images.unsplash.com/photo-1578575437130-527eed3abbec?w=1800')",
            }}
          />
          <div className="relative mx-auto max-w-7xl">
            <BackButton to="/" label="Back to Home" className="mb-6" />

            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div>
                <span className="inline-flex items-center gap-2 rounded-full border border-blue-400/40 bg-blue-500/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-blue-300">
                  <Globe size={15} aria-hidden="true" />
                  Verified B2B Catalog
                </span>
                <h1 className="mt-4 text-3xl font-bold md:text-5xl">
                  Global Trade Products
                </h1>
                <p className="mt-3 max-w-2xl text-gray-300">
                  Browse export-ready machinery, renewable energy systems, raw
                  metals, electronics, and commodities with verified HS codes.
                </p>
              </div>

              <Link
                to="/cart"
                className="inline-flex w-fit items-center gap-2.5 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
              >
                <ShoppingBag size={18} aria-hidden="true" />
                <span>View Cart ({cartCount})</span>
              </Link>
            </div>
          </div>
        </section>

        {/* Catalog Body 
        <section className="mx-auto max-w-7xl px-6 py-12">
          <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="w-full max-w-xl">
              <ProductSearch
                value={searchQuery}
                onChange={setSearchQuery}
                onClear={() => setSearchQuery("")}
              />
            </div>
            <p className="text-sm font-medium text-gray-600">
              Showing{" "}
              <span className="font-bold text-gray-900">
                {filteredProducts.length}
              </span>{" "}
              of {PRODUCTS_DATA.length} verified listings
            </p>
          </div>

          <div className="grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-3">
              <ProductFilter
                categories={PRODUCT_CATEGORIES}
                origins={PRODUCT_ORIGINS}
                selectedCategory={selectedCategory}
                selectedOrigin={selectedOrigin}
                onCategoryChange={setSelectedCategory}
                onOriginChange={setSelectedOrigin}
                onReset={handleReset}
              />
            </div>

            <div className="lg:col-span-9">
              <ProductGrid
                products={filteredProducts}
                onReset={handleReset}
              />
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default Products;*/
