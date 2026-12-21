import React from "react";
import { useDispatch } from "react-redux";
import toast from "react-hot-toast";
import { addItems, showAddItems } from "../utils/cartStore";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faStar } from "@fortawesome/free-solid-svg-icons";

const AccordianContent = ({ data }) => {
  const dispatch = useDispatch();

  const handleCartItem = (item) => {
    dispatch(addItems(item));
    dispatch(showAddItems());
    toast.success(`${item?.card?.info?.name || "Item"} added to cart`);
    setTimeout(() => {
      dispatch(showAddItems());
    }, 1500);
  };

  return (
    <div>
      {data.map((item) => {
        const info = item?.card?.info || {};
        const price = (info.price || info.defaultPrice || 0) / 100;
        const rating = info?.ratings?.aggregatedRating?.rating;
        const ratingCount = info?.ratings?.aggregatedRating?.ratingCountV2;

        return (
          <div
            key={info.id}
            className="flex flex-col sm:flex-row justify-between gap-4 p-5 hover:bg-slate-50/70 transition-colors"
          >
            <div className="flex-1 space-y-1.5">
              <div className="flex items-center gap-2">
                <span
                  className={`w-3.5 h-3.5 rounded-sm border flex items-center justify-center ${
                    info.isVeg === 0 ? "border-red-600" : "border-emerald-600"
                  }`}
                >
                  <span
                    className={`w-1.5 h-1.5 rounded-full ${
                      info.isVeg === 0 ? "bg-red-600" : "bg-emerald-600"
                    }`}
                  />
                </span>
                <h3 className="font-bold text-base text-slate-900">
                  {info.name}
                </h3>
              </div>

              <p className="font-semibold text-slate-800 text-sm">₹{price}</p>

              {rating && (
                <div className="flex items-center gap-1.5 text-xs">
                  <span className="bg-emerald-600 text-white px-1.5 py-0.5 rounded font-semibold inline-flex items-center gap-1">
                    <FontAwesomeIcon icon={faStar} className="text-[10px]" />
                    {rating}
                  </span>
                  {ratingCount && (
                    <span className="text-slate-400">({ratingCount})</span>
                  )}
                </div>
              )}

              {info.description && (
                <p className="text-sm text-slate-500 leading-relaxed pt-1">
                  {info.description}
                </p>
              )}
            </div>

            <div className="relative w-36 h-28 shrink-0 self-start sm:self-center">
              {info.imageId ? (
                <img
                  className="w-full h-full object-cover rounded-xl bg-slate-100"
                  src={
                    "https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_300,h_300,c_fit/" +
                    info.imageId
                  }
                  alt={info.name}
                />
              ) : (
                <div className="w-full h-full rounded-xl bg-slate-100" />
              )}
              <button
                type="button"
                onClick={() => handleCartItem(item)}
                className="absolute -bottom-2.5 left-1/2 -translate-x-1/2 bg-white hover:bg-emerald-50 text-emerald-600 border border-slate-200 shadow-md px-5 py-1 rounded-lg font-bold text-sm active:scale-95 transition"
              >
                ADD +
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default AccordianContent;
