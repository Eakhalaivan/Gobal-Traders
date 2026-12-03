import { Link, useLocation, useNavigate } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Heart, Package, Star } from "lucide-react";
import { useTradeStore } from "../../hooks/useTradeStore";
import { scrollToSection } from "../../utils/scrollToSection";

/**
 * Reusable product card component supporting standard and compact layouts,
 * wishlist toggle, optional quote CTA, and smooth hover/tap micro-animations.
 */
function ProductCard({
  product,
  variant = "default",
  showWishlist = true,
  showQuoteButton = true,
  quoteLabel = "Request Trade Quote",
  onQuoteClick,
  className = "",
}) {
  const location = useLocation();
  const navigate = useNavigate();
  const prefersReducedMotion = useReducedMotion();
  const { isWishlisted, toggleWishlist } = useTradeStore();

  if (!product) return null;

  const wishlisted = isWishlisted(product.id);
  const imgHeightClass = variant === "compact" ? "h-48" : "h-72";

  const handleQuoteClick = () => {
    if (onQuoteClick) {
      onQuoteClick(product);
      return;
    }

    window.dispatchEvent(
      new CustomEvent("prefillTradeEnquiry", {
        detail: {
          category: product.category,
          subject: `Trade Quote Request: ${product.name} (${product.packing})`,
          enquiryType: "Import",
        },
      })
    );

    if (location.pathname === "/" && scrollToSection("contact")) {
      return;
    }

    navigate(`/buyer-enquiry?product=${encodeURIComponent(product.name)}`);
  };

  return (
    <article
      className={`card-sheen group flex h-full flex-col rounded-2xl border border-gray-200 bg-white p-3 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-[#D6A84F]/70 hover:shadow-xl hover:shadow-[#101C35]/10 ${className}`}
    >
      <div className="relative shrink-0 overflow-hidden rounded-xl bg-stone-100">
        <Link to={`/products/${product.id}`} className="block">
          {product.image ? (
            <img
              src={product.image}
              alt={product.name}
              loading="lazy"
              className={`${imgHeightClass} w-full object-cover transition duration-700 group-hover:scale-105`}
            />
          ) : (
            <div
              className={`flex ${imgHeightClass} w-full flex-col items-center justify-center bg-stone-100 p-4 text-center text-gray-500`}
            >
              <Package size={36} className="text-amber-500" aria-hidden="true" />
              <p className="mt-2 text-xs font-semibold uppercase tracking-wider text-gray-700">
                Photo Pending
              </p>
            </div>
          )}
        </Link>

        {showWishlist && (
          <motion.button
            type="button"
            whileHover={prefersReducedMotion ? undefined : { scale: 1.12 }}
            whileTap={prefersReducedMotion ? undefined : { scale: 0.82 }}
            transition={{ type: "spring", stiffness: 450, damping: 20 }}
            aria-label={
              wishlisted
                ? `Remove ${product.name} from wishlist`
                : `Add ${product.name} to wishlist`
            }
            onClick={() => toggleWishlist(product)}
            className="absolute right-4 top-4 cursor-pointer rounded-full bg-white p-3 shadow-sm transition hover:text-red-500 hover:shadow-md"
          >
            <Heart
              size={18}
              className={wishlisted ? "fill-red-500 text-red-500" : "text-gray-700"}
              aria-hidden="true"
            />
          </motion.button>
        )}
      </div>

      <div className="flex flex-1 flex-col justify-between px-2 pb-3 pt-4">
        <div>
          <div className="flex items-start justify-between gap-2">
            <h3 className="min-h-[3rem] line-clamp-2 font-semibold text-gray-900">
              <Link to={`/products/${product.id}`} className="transition hover:text-blue-700">
                {product.name}
              </Link>
            </h3>
            <span className="inline-flex shrink-0 items-center gap-1 text-sm font-medium text-gray-800">
              <Star size={14} className="fill-amber-500 text-amber-500" aria-hidden="true" />
              {product.availability || "Export"}
            </span>
          </div>

          <p className="mt-1.5 text-xs font-medium text-blue-700">
            {product.category}
          </p>
        </div>

        <div className="mt-4 border-t border-gray-100 pt-3">
          <div className="flex items-center justify-between gap-2 text-sm">
            <span className="shrink-0 font-semibold text-gray-900">
              {product.packing}
            </span>
            <span className="truncate text-xs text-gray-500">
              Origin: {product.origin || "On Request"}
            </span>
          </div>

          {showQuoteButton && (
            <motion.button
              type="button"
              whileHover={prefersReducedMotion ? undefined : { y: -2 }}
              whileTap={prefersReducedMotion ? undefined : { scale: 0.96 }}
              transition={{ type: "spring", stiffness: 420, damping: 24 }}
              onClick={handleQuoteClick}
              className="group/btn relative mt-4 inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 overflow-hidden rounded-xl bg-slate-900 px-4 py-3 text-xs font-semibold uppercase tracking-widest text-white shadow-sm transition-colors duration-300 hover:bg-blue-600 hover:shadow-lg"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover/btn:translate-x-full"
              />
              <span className="relative z-10">{quoteLabel}</span>
              <ArrowRight
                size={14}
                aria-hidden="true"
                className="relative z-10 transition-transform duration-300 group-hover/btn:translate-x-1.5"
              />
            </motion.button>
          )}
        </div>
      </div>
    </article>
  );
}

export default ProductCard;
