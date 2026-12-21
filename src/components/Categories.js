import React, { useState, useEffect, useCallback } from "react";
import "../CSS/categories.css";
import CategoriesShimmer from "./CategoriesShimmer";
import { fetchSwiggyListing } from "../utils/swiggyClient";

const Categories = ({ selectedCategory = "", onSelectCategory }) => {
  const [elements, setElements] = useState([]);

  const fetchData = useCallback(async () => {
    const json = await fetchSwiggyListing();
    const imageGrids =
      json?.data?.cards[0]?.card?.card?.imageGridCards?.info || [];
    setElements(imageGrids);
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const handleCategoryClick = (elem) => {
    if (!onSelectCategory) return;
    const label = elem?.action?.text || "";
    if (!label) return;
    onSelectCategory(selectedCategory === label ? "" : label);
  };

  if (elements.length === 0) {
    return <CategoriesShimmer />;
  }

  const marqueeItems = [...elements, ...elements];

  return (
    <section className="w-full max-w-[1600px] mx-auto px-4 sm:px-8 lg:px-12 pt-6 pb-2">
      <div className="mb-4">
        <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
          What&apos;s on your mind?
        </h2>
        <p className="text-sm text-slate-500">
          Click a category to filter restaurants
        </p>
      </div>

      <div className="overflow-hidden relative py-2">
        <div className="category-marquee-track gap-4">
          {marqueeItems.map((elem, index) => {
            const label = elem?.action?.text || "";
            const isSelected = Boolean(label && selectedCategory === label);
            return (
              <button
                type="button"
                onClick={() => handleCategoryClick(elem)}
                key={`${elem.id}-${index}`}
                title={label ? `Filter by ${label}` : undefined}
                className={`w-[125px] md:w-[138px] shrink-0 rounded-2xl p-1.5 transition-all cursor-pointer ${
                  isSelected
                    ? "ring-2 ring-orange-500 bg-orange-50"
                    : "hover:bg-white hover:shadow-sm"
                }`}
              >
                <img
                  className="w-full h-auto object-contain rounded-xl"
                  src={
                    "https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_288,h_360/" +
                    elem?.imageId
                  }
                  alt={label || "Food category"}
                />
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Categories;
