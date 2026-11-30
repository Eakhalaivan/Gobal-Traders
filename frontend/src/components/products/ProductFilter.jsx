import { Filter, RotateCcw } from "lucide-react";

function ProductFilter({
  categories = [],
  origins = [],
  selectedCategory,
  selectedOrigin,
  onCategoryChange,
  onOriginChange,
  onReset,
}) {
  return (
    <aside
      aria-label="Product filters"
      className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm"
    >
      <div className="mb-5 flex items-center justify-between border-b border-gray-100 pb-4">
        <div className="flex items-center gap-2">
          <Filter size={18} className="text-blue-600" aria-hidden="true" />
          <h2 className="text-sm font-bold uppercase tracking-wider text-gray-900">
            Filter Catalog
          </h2>
        </div>

        <button
          type="button"
          onClick={onReset}
          className="inline-flex cursor-pointer items-center gap-1 text-xs font-semibold text-blue-600 hover:text-blue-700"
        >
          <RotateCcw size={14} aria-hidden="true" />
          Reset
        </button>
      </div>

      <div className="space-y-6">
        <fieldset>
          <legend className="mb-3 text-xs font-bold uppercase tracking-wider text-gray-500">
            Category
          </legend>
          <div className="space-y-2">
            {categories.map((category) => {
              const id = `cat-${category.replace(/\s+/g, "-").toLowerCase()}`;
              return (
                <div key={category} className="flex items-center gap-2.5">
                  <input
                    id={id}
                    type="radio"
                    name="product-category"
                    value={category}
                    checked={selectedCategory === category}
                    onChange={() => onCategoryChange(category)}
                    className="h-4 w-4 accent-blue-600"
                  />
                  <label
                    htmlFor={id}
                    className="cursor-pointer text-sm text-gray-700 hover:text-gray-950"
                  >
                    {category}
                  </label>
                </div>
              );
            })}
          </div>
        </fieldset>

        <fieldset className="border-t border-gray-100 pt-5">
          <legend className="mb-3 text-xs font-bold uppercase tracking-wider text-gray-500">
            Origin Country
          </legend>
          <div className="space-y-2">
            {origins.map((origin) => {
              const id = `orig-${origin.replace(/\s+/g, "-").toLowerCase()}`;
              return (
                <div key={origin} className="flex items-center gap-2.5">
                  <input
                    id={id}
                    type="radio"
                    name="product-origin"
                    value={origin}
                    checked={selectedOrigin === origin}
                    onChange={() => onOriginChange(origin)}
                    className="h-4 w-4 accent-blue-600"
                  />
                  <label
                    htmlFor={id}
                    className="cursor-pointer text-sm text-gray-700 hover:text-gray-950"
                  >
                    {origin}
                  </label>
                </div>
              );
            })}
          </div>
        </fieldset>
      </div>
    </aside>
  );
}

export default ProductFilter;
