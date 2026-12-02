import { useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Package } from "lucide-react";
import { useTradeStore } from "../../hooks/useTradeStore";
import ProductCard from "../products/ProductCard";
import MagneticButton from "../common/MagneticButton";
import { AnimatedHeading, FloatingMotes } from "../common/MotionPrimitives";

function ProductsShowcase() {
  const prefersReducedMotion = useReducedMotion();
  const { products, categories } = useTradeStore();
  const [activeCategory, setActiveCategory] = useState("All");

  const filterTabs = useMemo(() => ["All", ...categories], [categories]);

  const visibleProducts = useMemo(() => {
    const filtered =
      activeCategory === "All"
        ? products
        : products.filter((item) => item.category === activeCategory);
    return filtered.slice(0, 8);
  }, [products, activeCategory]);

  return (
    <section
      id="products"
      className="scroll-mt-20 relative overflow-hidden bg-stone-50 px-6 py-24 text-[#172033]"
    >
      <FloatingMotes tone="navy" />
      <div className="relative z-10 mx-auto max-w-7xl">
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
            Browse All {products.length} Products
          </MagneticButton>
        </div>

        {/* Category Tabs */}
        <div
          role="tablist"
          aria-label="Product categories"
          className="mb-10 flex flex-wrap gap-2"
        >
          {filterTabs.map((category) => {
            const active = activeCategory === category;
            return (
              <button
                key={category}
                role="tab"
                aria-selected={active}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`relative cursor-pointer rounded-full px-4 py-2 text-xs font-semibold tracking-wide transition ${
                  active
                    ? "text-[#101C35]"
                    : "border border-[#E7DCCB] bg-white text-slate-700 hover:border-[#244B80] hover:text-[#101C35]"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="products-category-pill"
                    transition={{ type: "spring", stiffness: 360, damping: 28 }}
                    className="absolute inset-0 rounded-full bg-[#D6A84F] shadow-md shadow-[#D6A84F]/25"
                  />
                )}
                <span className="relative z-10">{category}</span>
              </button>
            );
          })}
        </div>

        <motion.div
          layout
          className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-4"
        >
          <AnimatePresence mode="popLayout">
            {visibleProducts.map((product, index) => (
              <motion.div
                key={product.id}
                layout
                initial={prefersReducedMotion ? false : { opacity: 0, y: 20, scale: 0.97 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.94 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.35, delay: Math.min(index * 0.04, 0.2) }}
                className="h-full"
              >
                <ProductCard product={product} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}

export default ProductsShowcase;
