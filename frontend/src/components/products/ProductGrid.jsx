import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { PackageSearch } from "lucide-react";
import ProductCard from "./ProductCard";

function ProductGrid({
  products = [],
  onReset,
  cardVariant = "default",
  className = "",
}) {
  const prefersReducedMotion = useReducedMotion();

  if (products.length === 0) {
    return (
      <div className="rounded-2xl border border-gray-200 bg-white p-12 text-center shadow-sm">
        <PackageSearch
          size={48}
          className="mx-auto mb-4 text-gray-400"
          aria-hidden="true"
        />
        <h2 className="text-xl font-bold text-gray-900">
          No matching products found
        </h2>
        <p className="mt-2 text-sm text-gray-500">
          Try clearing your search query or resetting category and origin filters.
        </p>
        {onReset && (
          <button
            type="button"
            onClick={onReset}
            className="mt-6 cursor-pointer rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
          >
            Reset All Filters
          </button>
        )}
      </div>
    );
  }

  return (
    <motion.div
      layout
      className={`grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-4 ${className}`}
    >
      <AnimatePresence mode="popLayout">
        {products.map((product, index) => (
          <motion.div
            key={product.id}
            layout
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20, scale: 0.97 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.94 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.35, delay: Math.min(index * 0.04, 0.2) }}
            className="h-full"
          >
            <ProductCard product={product} variant={cardVariant} />
          </motion.div>
        ))}
      </AnimatePresence>
    </motion.div>
  );
}

export default ProductGrid;
