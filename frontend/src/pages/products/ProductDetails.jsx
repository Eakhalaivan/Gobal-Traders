import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  Check,
  CheckCircle2,
  Globe,
  MapPin,
  ShieldCheck,
  Ship,
  ShoppingBag,
  ShoppingCart,
  Star,
} from "lucide-react";
import Navbar from "../../components/navigation/Navbar";
import Footer from "../../components/navigation/Footer";
import BackButton from "../../components/common/Button";
import { addToCart } from "../../Redux/Slice/cartSlice";
import { PRODUCTS_DATA } from "./productsData";

function ProductDetails() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const [added, setAdded] = useState(false);

  const product =
    PRODUCTS_DATA.find((item) => String(item.id) === String(id)) ||
    PRODUCTS_DATA[0];

  const cartItems = useSelector((state) => state.cart.items);
  const cartCount = cartItems.reduce(
    (total, item) => total + (item.quantity || 1),
    0
  );

  const handleAddToCart = () => {
    dispatch(addToCart(product));
    setAdded(true);
    setTimeout(() => setAdded(false), 1200);
  };

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      <Navbar />

      <main className="mx-auto max-w-7xl px-6 py-12">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <BackButton to="/products" label="Back to Products" variant="light" />
          <Link
            to="/cart"
            className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-600"
          >
            <ShoppingBag size={17} aria-hidden="true" />
            View Cart ({cartCount})
          </Link>
        </div>

        <div className="grid gap-10 lg:grid-cols-12">
          {/* Left Image & Specs */}
          <div className="space-y-6 lg:col-span-7">
            <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
              <img
                src={product.image}
                alt={product.name}
                className="h-80 w-full object-cover sm:h-[420px]"
              />
            </div>

            <section className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
              <h2 className="text-lg font-bold text-gray-900">
                Product Overview
              </h2>
              <p className="mt-2.5 text-sm leading-7 text-gray-600">
                {product.description}
              </p>

              <h3 className="mt-6 text-xs font-bold uppercase tracking-wider text-gray-500">
                Technical Specifications
              </h3>
              <dl className="mt-3 grid gap-3 sm:grid-cols-2">
                {product.specs.map((spec) => (
                  <div
                    key={spec.label}
                    className="rounded-xl border border-gray-200 bg-gray-50 p-3.5"
                  >
                    <dt className="text-xs font-medium text-gray-500">
                      {spec.label}
                    </dt>
                    <dd className="mt-1 text-sm font-bold text-gray-900">
                      {spec.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </section>
          </div>

          {/* Right Summary Card */}
          <aside className="space-y-6 lg:col-span-5">
            <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="font-semibold uppercase tracking-wider text-blue-600">
                  {product.category}
                </span>
                <span className="rounded-full bg-gray-100 px-2.5 py-1 font-semibold text-gray-700">
                  HS {product.hsCode}
                </span>
              </div>

              <h1 className="mt-3 text-2xl font-bold text-gray-900 sm:text-3xl">
                {product.name}
              </h1>

              <div className="mt-3 flex items-center gap-4 text-sm text-gray-600">
                <span className="inline-flex items-center gap-1 font-semibold text-gray-900">
                  <Star
                    size={16}
                    className="fill-amber-400 text-amber-400"
                    aria-hidden="true"
                  />
                  {product.rating}
                </span>
                <span>({product.reviews} verified reviews)</span>
              </div>

              <div className="mt-5 flex items-baseline gap-2">
                <span className="text-3xl font-extrabold text-gray-900">
                  ₹{product.price.toLocaleString("en-IN")}
                </span>
                <span className="text-sm text-gray-500">/ {product.unit}</span>
              </div>

              <div className="mt-5 space-y-3 border-y border-gray-200 py-4 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-500">SKU Reference</span>
                  <span className="font-semibold text-gray-900">
                    {product.sku}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Minimum Order (MOQ)</span>
                  <span className="font-semibold text-gray-900">
                    {product.moq}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Estimated Lead Time</span>
                  <span className="font-semibold text-gray-900">
                    {product.leadTime}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Supported Incoterms</span>
                  <span className="font-semibold text-gray-900">
                    {product.incoterms.join(", ")}
                  </span>
                </div>
              </div>

              <div className="mt-5">
                <p className="text-xs font-bold uppercase tracking-wider text-gray-500">
                  Certifications
                </p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {product.certifications.map((cert) => (
                    <span
                      key={cert}
                      className="inline-flex items-center gap-1 rounded-lg bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700"
                    >
                      <CheckCircle2 size={13} aria-hidden="true" />
                      {cert}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6 flex flex-col gap-3">
                <button
                  type="button"
                  onClick={handleAddToCart}
                  className={`flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-sm font-semibold uppercase tracking-wider text-white transition ${
                    added
                      ? "bg-emerald-600"
                      : "bg-blue-600 hover:bg-blue-700"
                  }`}
                >
                  {added ? (
                    <>
                      <Check size={18} aria-hidden="true" />
                      Added to Cart
                    </>
                  ) : (
                    <>
                      <ShoppingCart size={18} aria-hidden="true" />
                      Add to Cart
                    </>
                  )}
                </button>

                <Link
                  to="/contact"
                  className="flex w-full items-center justify-center rounded-xl border border-gray-300 px-6 py-3 text-sm font-semibold text-gray-900 transition hover:bg-gray-50"
                >
                  Request Bulk Trade Quotation
                </Link>
              </div>
            </div>

            <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
              <div className="flex items-center gap-2 text-sm font-bold text-gray-900">
                <ShieldCheck
                  size={18}
                  className="text-blue-600"
                  aria-hidden="true"
                />
                Verified Supplier Details
              </div>
              <p className="mt-2 font-bold text-gray-900">{product.supplier}</p>
              <p className="mt-1 flex items-center gap-1.5 text-xs text-gray-600">
                <MapPin size={14} className="text-gray-400" aria-hidden="true" />
                Export Origin: {product.origin}
              </p>
              <div className="mt-4 flex flex-wrap gap-4 text-xs text-gray-600">
                <span className="inline-flex items-center gap-1">
                  <Globe size={14} className="text-blue-600" aria-hidden="true" />
                  Global Export Ready
                </span>
                <span className="inline-flex items-center gap-1">
                  <Ship size={14} className="text-gray-700" aria-hidden="true" />
                  FCL / Air Freight
                </span>
              </div>
            </div>
          </aside>
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default ProductDetails;
