import { ChevronLeft, ChevronRight } from "lucide-react";

function Pagination({ currentPage, totalPages, onPageChange }) {
  if (totalPages <= 1) return null;

  const pages = Array.from({ length: totalPages }, (_, idx) => idx + 1);

  return (
    <nav
      aria-label="Catalog pagination"
      className="mt-10 flex flex-wrap items-center justify-center gap-2"
    >
      <button
        type="button"
        disabled={currentPage <= 1}
        onClick={() => onPageChange(currentPage - 1)}
        aria-label="Previous page"
        className="inline-flex min-h-[40px] cursor-pointer items-center gap-1 rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-[#101C35] transition hover:border-[#101C35] disabled:cursor-not-allowed disabled:opacity-45"
      >
        <ChevronLeft size={15} aria-hidden="true" />
        Prev
      </button>

      {pages.map((page) => {
        const active = page === currentPage;
        return (
          <button
            key={page}
            type="button"
            aria-current={active ? "page" : undefined}
            onClick={() => onPageChange(page)}
            className={`inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl text-xs font-bold transition ${
              active
                ? "bg-[#101C35] text-[#D6A84F] shadow-md"
                : "border border-slate-300 bg-white text-[#172033] hover:border-[#D6A84F]"
            }`}
          >
            {page}
          </button>
        );
      })}

      <button
        type="button"
        disabled={currentPage >= totalPages}
        onClick={() => onPageChange(currentPage + 1)}
        aria-label="Next page"
        className="inline-flex min-h-[40px] cursor-pointer items-center gap-1 rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-[#101C35] transition hover:border-[#101C35] disabled:cursor-not-allowed disabled:opacity-45"
      >
        Next
        <ChevronRight size={15} aria-hidden="true" />
      </button>
    </nav>
  );
}

export default Pagination;
