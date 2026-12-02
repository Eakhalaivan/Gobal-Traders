import { RefreshCw, Shield } from "lucide-react";

function DashboardHeader({ title, subtitle, onResetCatalog }) {
  return (
    <div className="bg-[#101C35] px-6 py-10 text-white">
      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-[#D6A84F]/40 bg-[#D6A84F]/15 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-[#E4C076]">
            <Shield size={13} aria-hidden="true" />
            Frontend LocalStorage Admin
          </span>
          <h1 className="font-editorial mt-2 text-3xl font-bold sm:text-4xl">
            {title}
          </h1>
          <p className="mt-1 text-sm text-slate-300">{subtitle}</p>
        </div>

        {onResetCatalog && (
          <button
            type="button"
            onClick={onResetCatalog}
            className="inline-flex min-h-[42px] w-fit cursor-pointer items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-4 py-2 text-xs font-semibold text-white transition hover:border-[#D6A84F] hover:text-[#E4C076]"
          >
            <RefreshCw size={14} aria-hidden="true" />
            Reset Default 24 Products
          </button>
        )}
      </div>
    </div>
  );
}

export default DashboardHeader;
