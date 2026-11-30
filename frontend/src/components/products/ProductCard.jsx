import { useState } from "react";
import { Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import { Check, MapPin, ShieldCheck, ShoppingCart, Star } from "lucide-react";
import { addToCart } from "../../Redux/Slice/cartSlice";

function ProductCard({ product }) {
  const dispatch = useDispatch();
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    dispatch(addToCart(product));
    setAdded(true);
    setTimeout(() => setAdded(false), 1200);
  };

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:border-blue-400 hover:shadow-xl">
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-gray-100">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />
        <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-slate-900/90 px-3 py-1 text-xs font-semibold text-white backdrop-blur">
          <ShieldCheck size={14} className="text-amber-400" aria-hidden="true" />
          Verified
        </span>
        <span className="absolute right-3 top-3 rounded-full bg-white/95 px-2.5 py-1 text-xs font-semibold text-slate-800 shadow-sm">
          HS {product.hsCode}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center justify-between gap-2 text-xs">
          <span className="font-semibold text-blue-600">{product.category}</span>
          <span className="inline-flex items-center gap-1 font-semibold text-gray-800">
            <Star size={14} className="fill-amber-400 text-amber-400" aria-hidden="true" />
            {product.rating}
          </span>
        </div>

        <h3 className="mt-2 line-clamp-2 text-lg font-bold text-gray-900">
          <Link to={`/products/${product.id}`} className="hover:text-blue-600">
            {product.name}
          </Link>
        </h3>

        <p className="mt-1.5 flex items-center gap-1.5 text-xs text-gray-500">
          <MapPin size={14} className="shrink-0 text-gray-400" aria-hidden="true" />
          <span>
            {product.supplier} · {product.origin}
          </span>
        </p>

        <div className="mt-4 grid grid-cols-2 gap-2 rounded-xl bg-gray-50 p-3 text-xs">
          <div>
            <span className="block text-gray-500">FOB Price</span>
            <span className="text-sm font-bold text-gray-900">
              ₹{product.price.toLocaleString("en-IN")}
            </span>
          </div>
          <div>
            <span className="block text-gray-500">Min. Order</span>
            <span className="font-semibold text-gray-900">{product.moq}</span>
          </div>
        </div>

        <div className="mt-auto flex items-center gap-2.5 pt-5">
          <button
            type="button"
            onClick={handleAdd}
            className={`flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold uppercase tracking-wider transition ${
              added
                ? "bg-emerald-600 text-white"
                : "bg-slate-900 text-white hover:bg-blue-600"
            }`}
          >
            {added ? (
              <>
                <Check size={15} aria-hidden="true" />
                Added
              </>
            ) : (
              <>
                <ShoppingCart size={15} aria-hidden="true" />
                Add to Cart
              </>
            )}
          </button>

          <Link
            to={`/products/${product.id}`}
            className="rounded-xl border border-gray-300 px-3.5 py-2.5 text-xs font-semibold text-gray-800 transition hover:border-slate-900 hover:bg-gray-50"
          >
            Details
          </Link>
        </div>
      </div>
    </article>
  );
}

export default ProductCard;
