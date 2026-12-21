import React, { useState } from "react";
import { Link, useParams } from "react-router-dom";
import useRestaurantMenu from "../utils/useRestaurantMenu";
import Accordian from "./Accordian";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faStar } from "@fortawesome/free-solid-svg-icons";
import ResMenuShimmer from "./ResMenuShimmer";
import ItemAdded from "./ItemAdded";

const RestaurantMenu = () => {
  const [showIndex, setShowIndex] = useState(0);
  const { resId } = useParams();
  const Info = useRestaurantMenu(resId);

  if (Info === null) {
    return <ResMenuShimmer />;
  }

  const resInfo = Info?.cards?.find((e) => e?.card?.card?.info);

  if (!resInfo?.card?.card?.info) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center px-4 text-center">
        <p className="text-lg font-medium text-slate-600 mb-4">
          Unable to load restaurant menu right now.
        </p>
        <Link
          to="/"
          className="bg-orange-500 hover:bg-orange-600 text-white font-semibold px-5 py-2.5 rounded-xl transition"
        >
          Back to Restaurants
        </Link>
      </div>
    );
  }

  const {
    name,
    feeDetails,
    city,
    cuisines = [],
    avgRating,
    costForTwoMessage,
    totalRatingsString,
    cloudinaryImageId,
    locality,
    sla,
  } = resInfo.card.card.info;

  const categories =
    Info?.cards
      ?.find((e) => e?.groupedCard?.cardGroupMap?.REGULAR?.cards)
      ?.groupedCard?.cardGroupMap?.REGULAR?.cards?.filter(
        (e) =>
          e?.card?.card?.["@type"] ===
          "type.googleapis.com/swiggy.presentation.food.v2.ItemCategory"
      ) || [];

  return (
    <div className="bg-slate-50 min-h-screen pb-14">
      <ItemAdded />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 pt-6">
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-orange-600 mb-4 transition-colors"
        >
          &larr; Back to Restaurants
        </Link>

        {/* Restaurant Header Card */}
        <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm flex flex-col sm:flex-row justify-between gap-6 items-start sm:items-center">
          <div className="space-y-2 flex-1">
            <h1 className="font-extrabold text-2xl sm:text-3xl text-slate-900">
              {name}
            </h1>
            <p className="text-sm text-slate-500">{cuisines.join(", ")}</p>
            <p className="text-sm text-slate-600">
              {locality}
              {city ? `, ${city}` : ""}
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-1 text-sm font-medium text-slate-700">
              <span className="bg-emerald-600 text-white px-2.5 py-0.5 rounded-lg inline-flex items-center gap-1 font-semibold">
                <FontAwesomeIcon icon={faStar} className="text-xs" />
                {avgRating}
              </span>
              <span className="text-slate-400">({totalRatingsString})</span>
              <span>&bull;</span>
              <span>{sla?.slaString || `${sla?.deliveryTime || 25} mins`}</span>
              <span>&bull;</span>
              <span>{costForTwoMessage}</span>
            </div>
            {feeDetails?.message && (
              <p className="text-xs text-orange-600 font-medium pt-1">
                {feeDetails.message}
              </p>
            )}
          </div>

          {cloudinaryImageId && (
            <img
              src={
                "https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_660/" +
                cloudinaryImageId
              }
              alt={name}
              className="w-full sm:w-44 h-36 object-cover rounded-xl shadow-sm"
            />
          )}
        </div>

        {/* Menu Categories */}
        <div className="mt-8 space-y-4">
          {categories.map((cat, index) => (
            <Accordian
              key={cat?.card?.card?.title || index}
              data={cat?.card?.card}
              showItems={index === showIndex}
              setind={() => setShowIndex(showIndex === index ? null : index)}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default RestaurantMenu;
