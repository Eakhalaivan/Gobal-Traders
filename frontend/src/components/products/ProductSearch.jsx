import { useId } from "react";
import { Search, X } from "lucide-react";

function ProductSearch({ value, onChange, onClear }) {
  const inputId = useId();

  return (
    <search className="w-full">
      <form
        onSubmit={(e) => e.preventDefault()}
        className="relative flex w-full items-center"
      >
        <label htmlFor={inputId} className="sr-only">
          Search trade products by name, HS code, or supplier
        </label>
        <Search
          size={18}
          aria-hidden="true"
          className="pointer-events-none absolute left-4 text-gray-400"
        />
        <input
          id={inputId}
          type="search"
          name="q"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Search by product name, HS code, origin, or supplier..."
          autoCorrect="off"
          autoCapitalize="none"
          spellCheck={false}
          className="w-full rounded-xl border border-gray-300 bg-white py-3.5 pl-11 pr-11 text-sm text-gray-900 placeholder:text-gray-400 outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-600/15"
        />
        {value && (
          <button
            type="button"
            onClick={onClear}
            aria-label="Clear search"
            className="absolute right-3 inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg text-gray-400 hover:bg-gray-100 hover:text-gray-700"
          >
            <X size={16} aria-hidden="true" />
          </button>
        )}
      </form>
    </search>
  );
}

export default ProductSearch;
