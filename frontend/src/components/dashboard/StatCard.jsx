function StatCard({ icon: Icon, label, value, accent = "navy" }) {
  const accentStyles =
    accent === "gold"
      ? "bg-[#D6A84F] text-[#101C35]"
      : "bg-[#101C35] text-[#D6A84F]";

  return (
    <div className="flex items-center justify-between rounded-2xl border border-[#E7DCCB] bg-white p-5 shadow-xs">
      <div>
        <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
          {label}
        </p>
        <p className="font-editorial mt-1.5 text-3xl font-bold text-[#101C35]">
          {value}
        </p>
      </div>
      {Icon && (
        <span className={`flex h-12 w-12 items-center justify-center rounded-xl ${accentStyles}`}>
          <Icon size={22} aria-hidden="true" />
        </span>
      )}
    </div>
  );
}

export default StatCard;
