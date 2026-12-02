import { useId, useState } from "react";
import { CheckCircle2, Send, Truck } from "lucide-react";
import Navbar from "../../components/navigation/Navbar";
import Footer from "../../components/navigation/Footer";
import BackButton from "../../components/common/Button";
import MagneticButton from "../../components/common/MagneticButton";
import { useTradeStore } from "../../hooks/useTradeStore";

function SupplierEnquiry() {
  const idPrefix = useId();
  const { categories, submitSupplierEnquiry } = useTradeStore();

  const [form, setForm] = useState({
    supplierName: "",
    company: "",
    email: "",
    phone: "",
    originCountry: "",
    category: categories[0] || "Pulses & Lentils",
    productOffered: "",
    packingSpec: "",
    monthlyCapacity: "",
    notes: "",
  });
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (!form.supplierName.trim() || !form.email.trim() || !form.productOffered.trim()) {
      setError("Please fill in supplier name, email, and products offered.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }

    const res = submitSupplierEnquiry({
      ...form,
      supplierName: form.supplierName.trim(),
      email: form.email.trim(),
      productOffered: form.productOffered.trim(),
      source: "Supplier Enquiry Page",
    });

    if (!res.ok) {
      setError(res.error || "Unable to store supplier submission in localStorage.");
      return;
    }

    setSubmitted(res.item);
    setForm({
      supplierName: "",
      company: "",
      email: "",
      phone: "",
      originCountry: "",
      category: categories[0] || "Pulses & Lentils",
      productOffered: "",
      packingSpec: "",
      monthlyCapacity: "",
      notes: "",
    });
  };

  return (
    <div className="min-h-screen bg-[#F5EFE6] text-[#172033]">
      <Navbar />

      <main id="main-content" className="pt-20">
        <section className="bg-[#101C35] px-6 py-14 text-white">
          <div className="mx-auto max-w-7xl">
            <BackButton to="/" label="Back to Home" className="mb-5" />
            <span className="inline-flex items-center gap-2 rounded-full border border-[#D6A84F]/40 bg-[#D6A84F]/15 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-[#E4C076]">
              <Truck size={15} aria-hidden="true" />
              Manufacturer &amp; Mill Onboarding
            </span>
            <h1 className="font-editorial mt-4 text-4xl font-bold sm:text-5xl">
              Supplier Enquiry
            </h1>
            <p className="mt-3 max-w-2xl text-slate-300">
              List your mill, farm cooperative, or packaged-food capacity for
              international wholesale buyers.
            </p>
          </div>
        </section>

        <section className="mx-auto max-w-3xl px-6 py-14">
          <div className="rounded-3xl border border-[#E7DCCB] bg-white p-6 shadow-xl sm:p-10">
            <h2 className="font-editorial text-2xl font-bold text-[#101C35]">
              Submit Supplier Profile &amp; Packing Capacity
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              Saved locally in browser <code>localStorage</code>.
            </p>

            {submitted && (
              <div
                role="status"
                className="mt-5 flex items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-xs text-emerald-900"
              >
                <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-emerald-600" aria-hidden="true" />
                <div>
                  <p className="font-bold">Supplier Enquiry Logged (Ref #{submitted.id})</p>
                  <p className="mt-0.5">
                    Saved in browser storage for {submitted.productOffered}.
                  </p>
                </div>
              </div>
            )}

            {error && (
              <p role="alert" className="mt-5 rounded-xl bg-red-50 p-3 text-xs font-semibold text-red-700">
                {error}
              </p>
            )}

            <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor={`${idPrefix}-sname`} className="mb-1 block text-xs font-semibold">
                    Contact Name *
                  </label>
                  <input
                    id={`${idPrefix}-sname`}
                    type="text"
                    required
                    value={form.supplierName}
                    onChange={(e) => setForm((p) => ({ ...p, supplierName: e.target.value }))}
                    className="w-full rounded-xl border border-slate-300 bg-[#F7F8FA] px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label htmlFor={`${idPrefix}-scompany`} className="mb-1 block text-xs font-semibold">
                    Factory / Mill / Firm Name
                  </label>
                  <input
                    id={`${idPrefix}-scompany`}
                    type="text"
                    value={form.company}
                    onChange={(e) => setForm((p) => ({ ...p, company: e.target.value }))}
                    className="w-full rounded-xl border border-slate-300 bg-[#F7F8FA] px-3.5 py-2.5 text-sm"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                <div>
                  <label htmlFor={`${idPrefix}-semail`} className="mb-1 block text-xs font-semibold">
                    Business Email *
                  </label>
                  <input
                    id={`${idPrefix}-semail`}
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
                    className="w-full rounded-xl border border-slate-300 bg-[#F7F8FA] px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label htmlFor={`${idPrefix}-sphone`} className="mb-1 block text-xs font-semibold">
                    Phone Number
                  </label>
                  <input
                    id={`${idPrefix}-sphone`}
                    type="tel"
                    value={form.phone}
                    onChange={(e) => setForm((p) => ({ ...p, phone: e.target.value }))}
                    className="w-full rounded-xl border border-slate-300 bg-[#F7F8FA] px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label htmlFor={`${idPrefix}-sorigin`} className="mb-1 block text-xs font-semibold">
                    Origin / Location
                  </label>
                  <input
                    id={`${idPrefix}-sorigin`}
                    type="text"
                    value={form.originCountry}
                    onChange={(e) => setForm((p) => ({ ...p, originCountry: e.target.value }))}
                    className="w-full rounded-xl border border-slate-300 bg-[#F7F8FA] px-3.5 py-2.5 text-sm"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                <div>
                  <label htmlFor={`${idPrefix}-scat`} className="mb-1 block text-xs font-semibold">
                    Category
                  </label>
                  <select
                    id={`${idPrefix}-scat`}
                    value={form.category}
                    onChange={(e) => setForm((p) => ({ ...p, category: e.target.value }))}
                    className="w-full rounded-xl border border-slate-300 bg-[#F7F8FA] px-3 py-2.5 text-sm"
                  >
                    {categories.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor={`${idPrefix}-sprod`} className="mb-1 block text-xs font-semibold">
                    Products Supplied *
                  </label>
                  <input
                    id={`${idPrefix}-sprod`}
                    type="text"
                    required
                    value={form.productOffered}
                    onChange={(e) => setForm((p) => ({ ...p, productOffered: e.target.value }))}
                    placeholder="e.g. Dry Chilli, Turmeric, Rice"
                    className="w-full rounded-xl border border-slate-300 bg-[#F7F8FA] px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label htmlFor={`${idPrefix}-spack`} className="mb-1 block text-xs font-semibold">
                    Standard Packing
                  </label>
                  <input
                    id={`${idPrefix}-spack`}
                    type="text"
                    value={form.packingSpec}
                    onChange={(e) => setForm((p) => ({ ...p, packingSpec: e.target.value }))}
                    placeholder="e.g. 30 KG PP BAG"
                    className="w-full rounded-xl border border-slate-300 bg-[#F7F8FA] px-3.5 py-2.5 text-sm"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor={`${idPrefix}-scap`} className="mb-1 block text-xs font-semibold">
                    Monthly Supply Capacity
                  </label>
                  <input
                    id={`${idPrefix}-scap`}
                    type="text"
                    value={form.monthlyCapacity}
                    onChange={(e) => setForm((p) => ({ ...p, monthlyCapacity: e.target.value }))}
                    placeholder="e.g. 40 MT / Month"
                    className="w-full rounded-xl border border-slate-300 bg-[#F7F8FA] px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label htmlFor={`${idPrefix}-snotes`} className="mb-1 block text-xs font-semibold">
                    Export Readiness Notes
                  </label>
                  <input
                    id={`${idPrefix}-snotes`}
                    type="text"
                    value={form.notes}
                    onChange={(e) => setForm((p) => ({ ...p, notes: e.target.value }))}
                    placeholder="FSSAI / APEDA / Phytosanitary availability"
                    className="w-full rounded-xl border border-slate-300 bg-[#F7F8FA] px-3.5 py-2.5 text-sm"
                  />
                </div>
              </div>

              <MagneticButton type="submit" variant="navy">
                <span className="inline-flex items-center gap-2">
                  <Send size={15} aria-hidden="true" />
                  <span>Submit Supplier Profile</span>
                </span>
              </MagneticButton>
            </form>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default SupplierEnquiry;
