import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Layers, Package } from "lucide-react";
import Navbar from "../../components/navigation/Navbar";
import Footer from "../../components/navigation/Footer";
import BackButton from "../../components/common/Button";
import { useTradeStore } from "../../hooks/useTradeStore";

function Categories() {
  const prefersReducedMotion = useReducedMotion();
  const { categories, products } = useTradeStore();

  return (
    <div className="min-h-screen bg-[#F5EFE6] text-[#172033]">
      <Navbar />

      <main id="main-content" className="pt-20">
        <section className="bg-[#101C35] px-6 py-16 text-white">
          <div className="mx-auto max-w-7xl">
            <BackButton to="/" label="Back to Home" className="mb-6" />
            <span className="inline-flex items-center gap-2 rounded-full border border-[#D6A84F]/40 bg-[#D6A84F]/15 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-[#E4C076]">
              <Layers size={15} aria-hidden="true" />
              Structured Commodity Classification
            </span>
            <h1 className="font-editorial mt-4 text-4xl font-bold sm:text-5xl">
              Product Categories
            </h1>
            <p className="mt-3 max-w-2xl text-slate-300">
              Browse all wholesale import and export trade lines grouped by
              commodity category and bulk packing format.
            </p>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-6 py-16">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {categories.map((cat, idx) => {
              const items = products.filter((p) => p.category === cat);
              const sample = items.find((p) => p.image);
              return (
                <motion.article
                  key={cat}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: idx * 0.05 }}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-[#E7DCCB] bg-white shadow-sm transition hover:-translate-y-1 hover:border-[#D6A84F] hover:shadow-xl"
                >
                  <div className="relative h-48 overflow-hidden bg-[#101C35]">
                    {sample?.image ? (
                      <img
                        src={sample.image}
                        alt={cat}
                        loading="lazy"
                        className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center text-[#D6A84F]">
                        <Package size={38} aria-hidden="true" />
                      </div>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#091122]/80 via-transparent to-transparent" />
                    <span className="absolute bottom-3 left-4 rounded-full bg-[#D6A84F] px-3 py-1 text-xs font-bold text-[#101C35]">
                      {items.length} Product{items.length === 1 ? "" : "s"}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <h2 className="font-editorial text-2xl font-bold text-[#101C35]">
                        {cat}
                      </h2>
                      <p className="mt-2 text-xs leading-relaxed text-slate-600">
                        {items.length > 0
                          ? `Includes ${items
                              .slice(0, 3)
                              .map((i) => i.name)
                              .join(", ")}${items.length > 3 ? ", ..." : ""}`
                          : "Category ready for commodity assignments."}
                      </p>
                    </div>

                    <Link
                      to={`/products?category=${encodeURIComponent(cat)}`}
                      className="mt-6 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#244B80] transition group-hover:text-[#B98B32]"
                    >
                      <span>View {cat}</span>
                      <ArrowRight size={15} aria-hidden="true" />
                    </Link>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default Categories;
