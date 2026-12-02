import { useId, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { CheckCircle2, ClipboardList, Send } from "lucide-react";
import Navbar from "../../components/navigation/Navbar";
import Footer from "../../components/navigation/Footer";
import BackButton from "../../components/common/Button";
import MagneticButton from "../../components/common/MagneticButton";
import { useTradeStore } from "../../hooks/useTradeStore";

function BuyerEnquiry() {
  const [searchParams] = useSearchParams();
  const initialProduct = searchParams.get("product") || "";
  const idPrefix = useId();
  const { products, submitBuyerEnquiry } = useTradeStore();

  const [form, setForm] = useState({
    buyerName: "",
    company: "",
    email: "",
    phone: "",
    country: "",
    productName: initialProduct,
    packingPreference: "",
    quantity: "",
    notes: "",
  });
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (!form.buyerName.trim() || !form.email.trim() || !form.productName.trim()) {
      setError("Please fill in your name, email address, and product selection.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      setError("Please provide a valid business email address.");
      return;
    }

    const res = submitBuyerEnquiry({
      ...form,
      buyerName: form.buyerName.trim(),
      email: form.email.trim(),
      productName: form.productName.trim(),
      source: "Buyer Enquiry Page",
    });

    if (!res.ok) {
      setError(res.error || "Could not save enquiry to localStorage.");
      return;
    }

    setSubmitted(res.item);
    setForm({
      buyerName: "",
      company: "",
      email: "",
      phone: "",
      country: "",
      productName: "",
      packingPreference: "",
      quantity: "",
      notes: "",
    });
  };

  return (
    <div className="min-h-screen bg-[#F5EFE6] text-[#172033]">
      <Navbar />

      <main id="main-content" className="pt-20">
        <section className="bg-[#101C35] px-6 py-14 text-white">
          <div className="mx-auto max-w-7xl">
            <BackButton to="/products" label="Back to Products" className="mb-5" />
            <span className="inline-flex items-center gap-2 rounded-full border border-[#D6A84F]/40 bg-[#D6A84F]/15 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-[#E4C076]">
              <ClipboardList size={15} aria-hidden="true" />
              Wholesale Buyer Sourcing Desk
            </span>
            <h1 className="font-editorial mt-4 text-4xl font-bold sm:text-5xl">
              Buyer Enquiry
            </h1>
            <p className="mt-3 max-w-2xl text-slate-300">
              Request bulk packing quotations, sample availability, and export
              lead times directly into this browser&apos;s trade store.
            </p>
          </div>
        </section>

        <section className="mx-auto max-w-3xl px-6 py-14">
          <div className="rounded-3xl border border-[#E7DCCB] bg-white p-6 shadow-xl sm:p-10">
            <h2 className="font-editorial text-2xl font-bold text-[#101C35]">
              Submit Bulk Purchase Requirement
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              Stored locally in browser <code>localStorage</code>.
            </p>

            {submitted && (
              <div
                role="status"
                className="mt-5 flex items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-xs text-emerald-900"
              >
                <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-emerald-600" aria-hidden="true" />
                <div>
                  <p className="font-bold">Buyer Enquiry Recorded (Ref #{submitted.id})</p>
                  <p className="mt-0.5">
                    Saved in browser storage for {submitted.productName}. Pricing and
                    logistics are configured by admin.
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
                  <label htmlFor={`${idPrefix}-name`} className="mb-1 block text-xs font-semibold">
                    Buyer Name *
                  </label>
                  <input
                    id={`${idPrefix}-name`}
                    type="text"
                    required
                    value={form.buyerName}
                    onChange={(e) => setForm((p) => ({ ...p, buyerName: e.target.value }))}
                    className="w-full rounded-xl border border-slate-300 bg-[#F7F8FA] px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label htmlFor={`${idPrefix}-company`} className="mb-1 block text-xs font-semibold">
                    Company / Importer Name
                  </label>
                  <input
                    id={`${idPrefix}-company`}
                    type="text"
                    value={form.company}
                    onChange={(e) => setForm((p) => ({ ...p, company: e.target.value }))}
                    className="w-full rounded-xl border border-slate-300 bg-[#F7F8FA] px-3.5 py-2.5 text-sm"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                <div>
                  <label htmlFor={`${idPrefix}-email`} className="mb-1 block text-xs font-semibold">
                    Business Email *
                  </label>
                  <input
                    id={`${idPrefix}-email`}
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
                    className="w-full rounded-xl border border-slate-300 bg-[#F7F8FA] px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label htmlFor={`${idPrefix}-phone`} className="mb-1 block text-xs font-semibold">
                    Phone / WhatsApp
                  </label>
                  <input
                    id={`${idPrefix}-phone`}
                    type="tel"
                    value={form.phone}
                    onChange={(e) => setForm((p) => ({ ...p, phone: e.target.value }))}
                    className="w-full rounded-xl border border-slate-300 bg-[#F7F8FA] px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label htmlFor={`${idPrefix}-country`} className="mb-1 block text-xs font-semibold">
                    Destination Country
                  </label>
                  <input
                    id={`${idPrefix}-country`}
                    type="text"
                    value={form.country}
                    onChange={(e) => setForm((p) => ({ ...p, country: e.target.value }))}
                    className="w-full rounded-xl border border-slate-300 bg-[#F7F8FA] px-3.5 py-2.5 text-sm"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                <div>
                  <label htmlFor={`${idPrefix}-product`} className="mb-1 block text-xs font-semibold">
                    Product Required *
                  </label>
                  <input
                    id={`${idPrefix}-product`}
                    list={`${idPrefix}-products-list`}
                    required
                    value={form.productName}
                    onChange={(e) => setForm((p) => ({ ...p, productName: e.target.value }))}
                    placeholder="Select or type product"
                    className="w-full rounded-xl border border-slate-300 bg-[#F7F8FA] px-3.5 py-2.5 text-sm"
                  />
                  <datalist id={`${idPrefix}-products-list`}>
                    {products.map((p) => (
                      <option key={p.id} value={p.name}>
                        {p.packing}
                      </option>
                    ))}
                  </datalist>
                </div>
                <div>
                  <label htmlFor={`${idPrefix}-packing`} className="mb-1 block text-xs font-semibold">
                    Packing Format
                  </label>
                  <input
                    id={`${idPrefix}-packing`}
                    type="text"
                    value={form.packingPreference}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, packingPreference: e.target.value }))
                    }
                    placeholder="e.g. 30 KG PP BAG / 10 KG BOX"
                    className="w-full rounded-xl border border-slate-300 bg-[#F7F8FA] px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label htmlFor={`${idPrefix}-qty`} className="mb-1 block text-xs font-semibold">
                    Order Quantity
                  </label>
                  <input
                    id={`${idPrefix}-qty`}
                    type="text"
                    value={form.quantity}
                    onChange={(e) => setForm((p) => ({ ...p, quantity: e.target.value }))}
                    placeholder="e.g. 5 MT / 200 Boxes"
                    className="w-full rounded-xl border border-slate-300 bg-[#F7F8FA] px-3.5 py-2.5 text-sm"
                  />
                </div>
              </div>

              <div>
                <label htmlFor={`${idPrefix}-notes`} className="mb-1 block text-xs font-semibold">
                  Quality &amp; Delivery Notes
                </label>
                <textarea
                  id={`${idPrefix}-notes`}
                  rows={3}
                  value={form.notes}
                  onChange={(e) => setForm((p) => ({ ...p, notes: e.target.value }))}
                  placeholder="Preferred destination port, grading specification, or private labeling needs..."
                  className="w-full rounded-xl border border-slate-300 bg-[#F7F8FA] px-3.5 py-2.5 text-sm"
                />
              </div>

              <MagneticButton type="submit" variant="gold">
                <span className="inline-flex items-center gap-2">
                  <Send size={15} aria-hidden="true" />
                  <span>Submit Buyer Enquiry</span>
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

export default BuyerEnquiry;
