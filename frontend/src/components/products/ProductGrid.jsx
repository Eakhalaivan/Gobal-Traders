import { PackageSearch } from "lucide-react";
import ProductCard from "./ProductCard";

function ProductGrid({ products = [], onReset }) {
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
    <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}

export default ProductGrid;
