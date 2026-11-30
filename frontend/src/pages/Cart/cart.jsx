/*import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import {
  ArrowLeft,
  CheckCircle2,
  Minus,
  Plus,
  ShoppingBag,
  ShoppingCart,
  Trash2,
} from "lucide-react";
import {
  addToCart,
  removeFromCart,
  clearCart,
} from "../../Redux/Slice/cartSlice";

function parsePrice(value) {
  if (typeof value === "number") return value;
  const numeric = Number(String(value ?? "0").replace(/[^\d.]/g, ""));
  return Number.isFinite(numeric) ? numeric : 0;
}

function Cart() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [orderPlaced, setOrderPlaced] = useState(false);

  const cartItems = useSelector((state) => state.cart.items);

  const subtotal = cartItems.reduce(
    (sum, item) => sum + parsePrice(item.price) * (item.quantity || 1),
    0
  );
  const shipping = subtotal > 5000 || subtotal === 0 ? 0 : 250;
  const total = subtotal + shipping;

  const handleCheckout = () => {
    dispatch(clearCart());
    setOrderPlaced(true);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header }
      <div className="bg-black py-8 text-center text-white">
        <ShoppingBag size={35} className="mx-auto mb-3" aria-hidden="true" />
        <h1 className="font-serif text-3xl tracking-widest">
          YOUR SHOPPING BAG
        </h1>
        <p className="mt-2 text-sm text-gray-300">
          Review your selected trade products
        </p>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <button
          type="button"
          onClick={() => navigate("/")}
          className="mb-8 flex cursor-pointer items-center gap-2 text-gray-600 transition hover:text-black"
        >
          <ArrowLeft size={18} aria-hidden="true" />
          Continue Shopping
        </button>

        {orderPlaced ? (
          <div className="mx-auto max-w-xl rounded-xl bg-white p-12 text-center shadow-sm">
            <CheckCircle2
              size={65}
              className="mx-auto mb-5 text-emerald-600"
              aria-hidden="true"
            />
            <h2 className="font-serif text-3xl font-semibold text-gray-900">
              Order Placed Successfully!
            </h2>
            <p className="mt-4 leading-relaxed text-gray-600">
              Thank you for trading with <strong>GlobalTrade</strong>. Your
              order has been confirmed and is being prepared for dispatch.
            </p>
            <div className="mt-8 flex justify-center gap-4">
              <button
                type="button"
                onClick={() => {
                  setOrderPlaced(false);
                  navigate("/");
                }}
                className="cursor-pointer bg-black px-8 py-3 text-sm font-semibold uppercase tracking-wider text-white transition hover:bg-amber-700"
              >
                Back to Home
              </button>
              <button
                type="button"
                onClick={() => {
                  setOrderPlaced(false);
                  navigate("/products");
                }}
                className="cursor-pointer border border-black px-8 py-3 text-sm font-semibold uppercase tracking-wider transition hover:bg-black hover:text-white"
              >
                Explore More
              </button>
            </div>
          </div>
        ) : cartItems.length === 0 ? (
          <div className="rounded-xl bg-white p-12 text-center shadow-sm">
            <ShoppingCart
              size={55}
              className="mx-auto mb-5 text-gray-400"
              aria-hidden="true"
            />
            <h2 className="font-serif text-2xl">Your Cart is Empty</h2>
            <p className="mt-3 text-gray-500">
              You haven&apos;t added any products yet.
            </p>
            <button
              type="button"
              onClick={() => navigate("/products")}
              className="mt-7 cursor-pointer bg-black px-8 py-3 text-sm font-semibold uppercase tracking-wider text-white transition hover:bg-amber-700"
            >
              Explore Products
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
            {/* Cart Products }
            <div className="space-y-5 lg:col-span-2">
              {cartItems.map((item) => {
                const numericPrice = parsePrice(item.price);
                const quantity = item.quantity || 1;
                return (
                  <div
                    key={item.id}
                    className="flex flex-col gap-5 rounded-xl bg-white p-5 shadow-sm sm:flex-row"
                  >
                    {item.image && (
                      <img
                        src={item.image}
                        alt={item.name}
                        className="h-40 w-full rounded-lg object-cover sm:w-36"
                      />
                    )}

                    <div className="flex flex-1 flex-col justify-between">
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-widest text-amber-700">
                          {item.category || "Trade Collection"}
                        </p>
                        <h3 className="mt-2 font-serif text-lg font-semibold">
                          {item.name}
                        </h3>
                        <p className="mt-2 font-medium text-gray-700">
                          ₹{numericPrice.toLocaleString("en-IN")}
                        </p>
                      </div>

                      <div className="mt-5 flex items-center justify-between">
                        <div className="flex items-center rounded-lg border">
                          <button
                            type="button"
                            onClick={() => dispatch(removeFromCart(item.id))}
                            aria-label={`Remove ${item.name}`}
                            className="cursor-pointer p-2 text-gray-600 hover:text-black"
                          >
                            <Minus size={15} aria-hidden="true" />
                          </button>

                          <span className="px-4 text-sm font-medium">
                            {quantity}
                          </span>

                          <button
                            type="button"
                            onClick={() => dispatch(addToCart(item))}
                            aria-label={`Add one more ${item.name}`}
                            className="cursor-pointer p-2 text-gray-600 hover:text-black"
                          >
                            <Plus size={15} aria-hidden="true" />
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={() => dispatch(removeFromCart(item.id))}
                          className="flex cursor-pointer items-center gap-1.5 text-sm text-red-500 transition hover:text-red-700"
                        >
                          <Trash2 size={16} aria-hidden="true" />
                          Remove
                        </button>
                      </div>
                    </div>

                    <div className="font-semibold text-gray-900 sm:text-right">
                      ₹{(numericPrice * quantity).toLocaleString("en-IN")}
                    </div>
                  </div>
                );
              })}

              <button
                type="button"
                onClick={() => dispatch(clearCart())}
                className="cursor-pointer rounded-lg border border-red-200 px-4 py-2 text-sm font-medium text-red-600 transition hover:bg-red-50"
              >
                Clear Cart
              </button>
            </div>

            {/* Order Summary }
            <div className="h-fit rounded-xl bg-white p-6 shadow-sm">
              <h2 className="border-b pb-4 font-serif text-xl font-semibold">
                Order Summary
              </h2>

              <div className="mt-5 space-y-4 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-500">Subtotal</span>
                  <span>₹{subtotal.toLocaleString("en-IN")}</span>
                </div>

                <div className="flex justify-between">
                  <span className="text-gray-500">Shipping</span>
                  <span>
                    {shipping === 0
                      ? "FREE"
                      : `₹${shipping.toLocaleString("en-IN")}`}
                  </span>
                </div>

                <div className="flex justify-between border-t pt-4 text-lg font-bold">
                  <span>Total</span>
                  <span>₹{total.toLocaleString("en-IN")}</span>
                </div>
              </div>

              <button
                type="button"
                onClick={handleCheckout}
                className="mt-7 w-full cursor-pointer rounded-sm bg-black py-4 text-sm font-semibold uppercase tracking-widest text-white transition hover:bg-amber-700"
              >
                Proceed to Checkout
              </button>

              <p className="mt-4 text-center text-xs text-gray-400">
                Secure SSL Encrypted Checkout
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default Cart;*/
