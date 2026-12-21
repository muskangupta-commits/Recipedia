import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faStar } from "@fortawesome/free-solid-svg-icons";

const RestaurantCard = ({ resData }) => {
  const {
    name,
    cuisines = [],
    avgRating,
    cloudinaryImageId,
    sla,
    costForTwo,
    areaName,
    aggregatedDiscountInfoV3,
  } = resData?.info || {};

  const discountHeader = aggregatedDiscountInfoV3?.header;
  const discountSub = aggregatedDiscountInfoV3?.subHeader;
  const discountText = [discountHeader, discountSub].filter(Boolean).join(" ");

  return (
    <div className="group bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-pointer flex flex-col h-full">
      <div className="relative h-44 w-full overflow-hidden bg-slate-100">
        <img
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          src={
            "https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_660/" +
            cloudinaryImageId
          }
          alt={name}
        />
        <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/75 to-transparent" />
        {discountText && (
          <span className="absolute bottom-2.5 left-3 text-white font-extrabold text-sm tracking-wide drop-shadow">
            {discountText}
          </span>
        )}
      </div>

      <div className="p-4 flex flex-col flex-grow justify-between">
        <div>
          <div className="flex items-start justify-between gap-2">
            <h2 className="font-bold text-lg text-slate-900 truncate">
              {name}
            </h2>
            <span className="shrink-0 bg-emerald-600 text-white text-xs font-semibold px-2 py-0.5 rounded-md flex items-center gap-1">
              <FontAwesomeIcon icon={faStar} className="text-[10px]" />
              {avgRating}
            </span>
          </div>

          <p className="mt-1 text-sm text-slate-500 truncate">
            {cuisines.join(", ")}
          </p>
        </div>

        <div className="mt-3 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-medium text-slate-600">
          <span>{sla?.deliveryTime} mins</span>
          <span>{costForTwo}</span>
          <span className="truncate max-w-[110px]" title={areaName}>
            {areaName}
          </span>
        </div>
      </div>
    </div>
  );
};

export default RestaurantCard;
