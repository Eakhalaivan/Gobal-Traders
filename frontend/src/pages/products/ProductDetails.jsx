import { useId, useState } from "react";
import { useParams } from "react-router-dom";
import {
  AlertTriangle,
  CheckCircle2,
  Heart,
  MapPin,
  Package,
  Send,
} from "lucide-react";
import Navbar from "../../components/navigation/Navbar";
import Footer from "../../components/navigation/Footer";
import BackButton from "../../components/common/Button";
import MagneticButton from "../../components/common/MagneticButton";
import ProductGrid from "../../components/products/ProductGrid";
import { useTradeStore } from "../../hooks/useTradeStore";

function ProductDetails() {
  const { id } = useParams();
  const idPrefix = useId();
  const { products, isWishlisted, toggleWishlist, submitBuyerEnquiry } =
    useTradeStore();

  const product =
    products.find((item) => String(item.id) === String(id)) || products[0];

  const [formMode, setFormMode] = useState("quotation");
  const [enquiry, setEnquiry] = useState({
    buyerName: "",
    company: "",
    email: "",
    country: "",
    quantity: "",
    notes: "",
  });
  const [status, setStatus] = useState("");

  if (!product) return null;

  const wishlisted = isWishlisted(product.id);
  const relatedProducts = products
    .filter((item) => item.id !== product.id && item.category === product.category)
    .slice(0, 4);

  const handleEnquirySubmit = (e) => {
    e.preventDefault();
    if (!enquiry.buyerName.trim() || !enquiry.email.trim()) return;

    submitBuyerEnquiry({
      ...enquiry,
      productName: product.name,
      packingPreference: product.packing,
      source:
        formMode === "quotation"
          ? "Product Details — Request Quotation"
          : "Product Details — Buyer Enquiry",
    });
    setStatus(
      `${formMode === "quotation" ? "Quotation request" : "Buyer enquiry"} for "${product.name}" saved locally in browser localStorage.`
    );
    setEnquiry({
      buyerName: "",
      company: "",
      email: "",
      country: "",
      quantity: "",
      notes: "",
    });
  };

  return (
    <div className="min-h-screen bg-[#F5EFE6] text-[#172033]">
      <Navbar />

      <main id="main-content" className="mx-auto max-w-7xl px-6 pb-20 pt-28">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <BackButton to="/products" label="Back to Products" variant="light" />
        </div>

        <div className="grid gap-10 lg:grid-cols-12">
          {/* Left Product Photo + Specifications */}
          <div className="space-y-6 lg:col-span-6">
            <div className="overflow-hidden rounded-3xl border border-[#E7DCCB] bg-white shadow-md">
              {product.image ? (
                <img
                  src={product.image}
                  alt={product.name}
                  className="h-80 w-full object-cover sm:h-[440px]"
                />
              ) : (
                <div className="flex h-80 flex-col items-center justify-center bg-[#F5EFE6] p-8 text-center sm:h-[440px]">
                  <Package size={48} className="text-[#D6A84F]" aria-hidden="true" />
                  <p className="mt-3 text-sm font-bold text-[#101C35]">
                    Verified Product Photo Pending
                  </p>
                  <p className="mt-1 max-w-xs text-xs text-slate-600">
                    Verified supplier photograph pending upload.
                  </p>
                </div>
              )}
            </div>

            <section className="rounded-2xl border border-[#E7DCCB] bg-white p-6 shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-bold uppercase tracking-wider text-[#244B80]">
                  {product.category}
                </span>
                <span className="rounded-full bg-[#FBF4E4] px-3 py-1 text-xs font-bold text-[#B98B32]">
                  Packing: {product.packing}
                </span>
              </div>

              <h1 className="font-editorial mt-3 text-3xl font-bold text-[#101C35] sm:text-4xl">
                {product.name}
              </h1>

              {product.spellingNote && (
                <div className="mt-3 flex items-start gap-2 rounded-xl border border-[#D6A84F]/40 bg-[#FBF4E4] p-3 text-xs text-[#172033]">
                  <AlertTriangle size={15} className="mt-0.5 shrink-0 text-[#B98B32]" aria-hidden="true" />
                  <span>{product.spellingNote}</span>
                </div>
              )}

              <p className="mt-4 text-sm leading-7 text-slate-600">
                {product.description}
              </p>

              {/* Admin-Configurable Trade Specs */}
              <dl className="mt-6 grid grid-cols-1 gap-3 border-t border-slate-100 pt-5 sm:grid-cols-2">
                <div className="rounded-xl bg-[#F5EFE6]/70 p-3.5">
                  <dt className="text-[11px] font-semibold uppercase text-slate-500">
                    Packing Specification
                  </dt>
                  <dd className="mt-1 text-sm font-bold text-[#101C35]">
                    {product.packing}
                  </dd>
                </div>
                <div className="rounded-xl bg-[#F5EFE6]/70 p-3.5">
                  <dt className="text-[11px] font-semibold uppercase text-slate-500">
                    Available Quantities
                  </dt>
                  <dd className="mt-1 text-sm font-bold text-[#101C35]">
                    {product.availableQuantity || "Configurable by Admin"}
                  </dd>
                </div>
                <div className="rounded-xl bg-[#F5EFE6]/70 p-3.5">
                  <dt className="text-[11px] font-semibold uppercase text-slate-500">
                    Minimum Order Quantity
                  </dt>
                  <dd className="mt-1 text-sm font-bold text-[#101C35]">
                    {product.moq || "Configurable by Admin"}
                  </dd>
                </div>
                <div className="rounded-xl bg-[#F5EFE6]/70 p-3.5">
                  <dt className="flex items-center gap-1 text-[11px] font-semibold uppercase text-slate-500">
                    <MapPin size={12} className="text-[#B98B32]" aria-hidden="true" />
                    Country of Origin
                  </dt>
                  <dd className="mt-1 text-sm font-bold text-[#101C35]">
                    {product.origin || "Configurable by Admin"}
                  </dd>
                </div>
                <div className="rounded-xl bg-[#F5EFE6]/70 p-3.5 sm:col-span-2">
                  <dt className="text-[11px] font-semibold uppercase text-slate-500">
                    Export Packaging Information
                  </dt>
                  <dd className="mt-1 text-sm font-semibold text-[#101C35]">
                    {product.exportPackaging || `${product.packing} standard export-grade packaging`}
                  </dd>
                </div>
              </dl>

              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href="#product-enquiry-panel"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#101C35] px-5 py-3 text-xs font-bold uppercase tracking-wider text-[#D6A84F] transition hover:bg-[#244B80]"
                >
                  <Send size={15} aria-hidden="true" />
                  <span>Request Bulk Quotation</span>
                </a>

                <button
                  type="button"
                  onClick={() => toggleWishlist(product)}
                  className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-[#E7DCCB] bg-white px-5 py-3 text-xs font-bold text-[#101C35] transition hover:border-[#D6A84F]"
                >
                  <Heart
                    size={16}
                    className={wishlisted ? "fill-red-500 text-red-500" : "text-[#101C35]"}
                    aria-hidden="true"
                  />
                  <span>{wishlisted ? "Saved" : "Wishlist"}</span>
                </button>
              </div>
            </section>
          </div>

          {/* Right Quotation & Buyer Enquiry Tabs */}
          <aside id="product-enquiry-panel" className="scroll-mt-24 lg:col-span-6">
            <div className="rounded-3xl border border-[#E7DCCB] bg-white p-6 shadow-lg sm:p-8">
              <div className="flex gap-2 rounded-xl bg-[#F5EFE6] p-1">
                <button
                  type="button"
                  onClick={() => {
                    setFormMode("quotation");
                    setStatus("");
                  }}
                  className={`flex-1 cursor-pointer rounded-lg py-2.5 text-xs font-bold transition ${
                    formMode === "quotation"
                      ? "bg-[#101C35] text-[#D6A84F] shadow-sm"
                      : "text-[#172033]"
                  }`}
                >
                  Request a Quotation
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setFormMode("enquiry");
                    setStatus("");
                  }}
                  className={`flex-1 cursor-pointer rounded-lg py-2.5 text-xs font-bold transition ${
                    formMode === "enquiry"
                      ? "bg-[#101C35] text-[#D6A84F] shadow-sm"
                      : "text-[#172033]"
                  }`}
                >
                  Buyer Enquiry Form
                </button>
              </div>

              <h2 className="font-editorial mt-5 text-2xl font-bold text-[#101C35]">
                {formMode === "quotation"
                  ? `Request Quotation for ${product.name}`
                  : `Direct Buyer Enquiry — ${product.name}`}
              </h2>
              <p className="mt-1 text-xs text-slate-500">
                Packing: {product.packing} · Saved locally in browser{" "}
                <code>localStorage</code>.
              </p>

              {status && (
                <div
                  role="status"
                  className="mt-4 flex items-center gap-2 rounded-xl bg-emerald-50 p-3 text-xs font-semibold text-emerald-800"
                >
                  <CheckCircle2 size={16} aria-hidden="true" />
                  <span>{status}</span>
                </div>
              )}

              <form onSubmit={handleEnquirySubmit} className="mt-5 space-y-3.5">
                <div className="grid gap-3.5 sm:grid-cols-2">
                  <div>
                    <label htmlFor={`${idPrefix}-bname`} className="mb-1 block text-xs font-semibold">
                      Full Name *
                    </label>
                    <input
                      id={`${idPrefix}-bname`}
                      required
                      type="text"
                      value={enquiry.buyerName}
                      onChange={(e) => setEnquiry((p) => ({ ...p, buyerName: e.target.value }))}
                      className="w-full rounded-xl border border-slate-300 bg-[#F7F8FA] px-3.5 py-2 text-sm"
                    />
                  </div>
                  <div>
                    <label htmlFor={`${idPrefix}-bcomp`} className="mb-1 block text-xs font-semibold">
                      Company Name
                    </label>
                    <input
                      id={`${idPrefix}-bcomp`}
                      type="text"
                      value={enquiry.company}
                      onChange={(e) => setEnquiry((p) => ({ ...p, company: e.target.value }))}
                      className="w-full rounded-xl border border-slate-300 bg-[#F7F8FA] px-3.5 py-2 text-sm"
                    />
                  </div>
                </div>

                <div className="grid gap-3.5 sm:grid-cols-2">
                  <div>
                    <label htmlFor={`${idPrefix}-bemail`} className="mb-1 block text-xs font-semibold">
                      Email Address *
                    </label>
                    <input
                      id={`${idPrefix}-bemail`}
                      required
                      type="email"
                      value={enquiry.email}
                      onChange={(e) => setEnquiry((p) => ({ ...p, email: e.target.value }))}
                      className="w-full rounded-xl border border-slate-300 bg-[#F7F8FA] px-3.5 py-2 text-sm"
                    />
                  </div>
                  <div>
                    <label htmlFor={`${idPrefix}-bcountry`} className="mb-1 block text-xs font-semibold">
                      Destination Country
                    </label>
                    <input
                      id={`${idPrefix}-bcountry`}
                      type="text"
                      value={enquiry.country}
                      onChange={(e) => setEnquiry((p) => ({ ...p, country: e.target.value }))}
                      className="w-full rounded-xl border border-slate-300 bg-[#F7F8FA] px-3.5 py-2 text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor={`${idPrefix}-bqty`} className="mb-1 block text-xs font-semibold">
                    Required Quantity ({product.packing})
                  </label>
                  <input
                    id={`${idPrefix}-bqty`}
                    type="text"
                    value={enquiry.quantity}
                    onChange={(e) => setEnquiry((p) => ({ ...p, quantity: e.target.value }))}
                    placeholder="e.g. 50 Bags / 100 Boxes / 1×20ft Container"
                    className="w-full rounded-xl border border-slate-300 bg-[#F7F8FA] px-3.5 py-2 text-sm"
                  />
                </div>

                <div>
                  <label htmlFor={`${idPrefix}-bnotes`} className="mb-1 block text-xs font-semibold">
                    Shipping Port / Specification Notes
                  </label>
                  <textarea
                    id={`${idPrefix}-bnotes`}
                    rows={3}
                    value={enquiry.notes}
                    onChange={(e) => setEnquiry((p) => ({ ...p, notes: e.target.value }))}
                    placeholder="Target Incoterm (FOB/CIF), port of discharge, or custom labeling..."
                    className="w-full rounded-xl border border-slate-300 bg-[#F7F8FA] px-3.5 py-2 text-sm"
                  />
                </div>

                <MagneticButton type="submit" variant="gold" className="w-full">
                  <span className="inline-flex items-center gap-2">
                    <Send size={15} aria-hidden="true" />
                    <span>
                      {formMode === "quotation" ? "Submit Quotation Request" : "Send Buyer Enquiry"}
                    </span>
                  </span>
                </MagneticButton>
              </form>
            </div>
          </aside>
        </div>

        {relatedProducts.length > 0 && (
          <section className="mt-16 border-t border-[#E7DCCB] pt-12">
            <h2 className="font-editorial mb-6 text-2xl font-bold text-[#101C35] sm:text-3xl">
              Related Commodities in {product.category}
            </h2>
            <ProductGrid products={relatedProducts} cardVariant="compact" />
          </section>
        )}
      </main>

      <Footer />
    </div>
  );
}

export default ProductDetails;
