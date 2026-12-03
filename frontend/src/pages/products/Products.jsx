import { useSearchParams } from "react-router-dom";
import { Globe } from "lucide-react";
import Navbar from "../../components/navigation/Navbar";
import Footer from "../../components/navigation/Footer";
import BackButton from "../../components/common/Button";
import ProductsCatalogue from "../../components/products/ProductsCatalogue";

function Products() {
  const [searchParams] = useSearchParams();
  const initialCat = searchParams.get("category") || "All";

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

        <ProductsCatalogue id="products-page" initialCategory={initialCat} />
      </main>

      <Footer />
    </div>
  );
}

export default Products;
