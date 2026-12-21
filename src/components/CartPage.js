import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import {
  clearCart,
  decrementItem,
  incrementItem,
  removeItemById,
} from "../utils/cartStore";

const EmptyCart = () => (
  <div className="min-h-[75vh] flex flex-col items-center justify-center px-4 text-center bg-slate-50">
    <div className="bg-white border border-slate-200 rounded-2xl p-10 max-w-md shadow-sm">
      <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-orange-50 text-orange-500 flex items-center justify-center text-3xl">
        🛒
      </div>
      <h1 className="text-2xl font-bold text-slate-900">Your Cart is Empty</h1>
      <p className="text-slate-500 mt-2 mb-6 text-sm">
        Looks like you haven&apos;t added any dishes yet. Explore restaurants and
        add your favorites.
      </p>
      <Link
        to="/"
        className="inline-block bg-orange-500 hover:bg-orange-600 text-white font-semibold py-2.5 px-6 rounded-xl shadow-sm transition"
      >
        Explore Restaurants
      </Link>
    </div>
  </div>
);

const CartPage = () => {
  const cartItems = useSelector((store) => store.cart.items);
  const dispatch = useDispatch();

  if (cartItems.length === 0) {
    return <EmptyCart />;
  }

  const itemTotal = cartItems.reduce((sum, item) => {
    const info = item?.card?.info || {};
    const unitPrice = (info.price || info.defaultPrice || 0) / 100;
    return sum + unitPrice * (item.quantity || 1);
  }, 0);

  const deliveryFee = itemTotal >= 499 ? 0 : 35;
  const taxes = Math.round(itemTotal * 0.05);
  const grandTotal = itemTotal + deliveryFee + taxes;

  const handlePlaceOrder = () => {
    toast.success("Order placed successfully! Your food is being prepared.");
    dispatch(clearCart());
  };

  return (
    <div className="bg-slate-50 min-h-screen py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              Your Cart
            </h1>
            <p className="text-sm text-slate-500">
              Review your items and proceed to checkout
            </p>
          </div>
          <button
            type="button"
            onClick={() => dispatch(clearCart())}
            className="text-sm font-semibold text-red-600 hover:text-red-700 border border-red-200 bg-red-50 hover:bg-red-100 px-3.5 py-1.5 rounded-lg transition"
          >
            Clear Cart
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
          {/* Items List */}
          <div className="lg:col-span-2 bg-white border border-slate-200 rounded-2xl shadow-sm divide-y divide-slate-100">
            {cartItems.map((item) => {
              const info = item?.card?.info || {};
              const unitPrice = (info.price || info.defaultPrice || 0) / 100;
              const qty = item.quantity || 1;

              return (
                <div
                  key={info.id}
                  className="p-4 sm:p-5 flex items-center justify-between gap-4"
                >
                  <div className="flex items-center gap-4 min-w-0">
                    {info.imageId && (
                      <img
                        src={
                          "https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_300,h_300,c_fit/" +
                          info.imageId
                        }
                        alt={info.name}
                        className="w-16 h-16 rounded-xl object-cover shrink-0 bg-slate-100"
                      />
                    )}
                    <div className="min-w-0">
                      <h3 className="font-bold text-slate-900 truncate">
                        {info.name}
                      </h3>
                      <p className="text-sm text-slate-500">
                        ₹{unitPrice} each
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 shrink-0">
                    <div className="flex items-center border border-slate-200 rounded-lg overflow-hidden">
                      <button
                        type="button"
                        onClick={() => dispatch(decrementItem(info.id))}
                        className="px-2.5 py-1 text-slate-700 hover:bg-slate-100 font-bold"
                        aria-label="Decrease quantity"
                      >
                        -
                      </button>
                      <span className="px-3 py-1 text-sm font-semibold text-slate-900">
                        {qty}
                      </span>
                      <button
                        type="button"
                        onClick={() => dispatch(incrementItem(info.id))}
                        className="px-2.5 py-1 text-emerald-600 hover:bg-emerald-50 font-bold"
                        aria-label="Increase quantity"
                      >
                        +
                      </button>
                    </div>

                    <span className="w-16 text-right font-bold text-slate-900">
                      ₹{unitPrice * qty}
                    </span>

                    <button
                      type="button"
                      onClick={() => dispatch(removeItemById(info.id))}
                      className="text-slate-400 hover:text-red-500 text-lg font-bold px-1"
                      aria-label="Remove item"
                    >
                      &times;
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Order Summary */}
          <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-4">
            <h2 className="text-lg font-bold text-slate-900">Bill Details</h2>
            <div className="space-y-2 text-sm text-slate-600">
              <div className="flex justify-between">
                <span>Item Total</span>
                <span className="font-medium text-slate-900">₹{itemTotal}</span>
              </div>
              <div className="flex justify-between">
                <span>Delivery Fee</span>
                <span className="font-medium text-slate-900">
                  {deliveryFee === 0 ? "FREE" : `₹${deliveryFee}`}
                </span>
              </div>
              <div className="flex justify-between">
                <span>GST &amp; Charges (5%)</span>
                <span className="font-medium text-slate-900">₹{taxes}</span>
              </div>
            </div>

            <div className="border-t border-slate-200 pt-3 flex justify-between items-center font-extrabold text-lg text-slate-900">
              <span>To Pay</span>
              <span>₹{grandTotal}</span>
            </div>

            <button
              type="button"
              onClick={handlePlaceOrder}
              className="w-full bg-orange-500 hover:bg-orange-600 text-white font-bold py-3 rounded-xl shadow-sm transition"
            >
              Place Order &bull; ₹{grandTotal}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartPage;
