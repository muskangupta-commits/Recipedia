import React, { useEffect, useMemo, useState } from "react";
import RestaurantCard from "./RestaurantCard";
import Shimmer from "./Shimmer";
import { useNavigate } from "react-router-dom";
import Categories from "./Categories";
import { fetchSwiggyListing } from "../utils/swiggyClient";

const FILTERS = [
  { id: "all", label: "All Restaurants" },
  { id: "topRated", label: "Top Rated 4.3+" },
  { id: "fastDelivery", label: "Fast Delivery (< 25m)" },
  { id: "budget", label: "Budget (Under ₹300)" },
];

const parseCostForTwo = (costStr = "") => {
  const match = String(costStr).match(/\d+/);
  return match ? Number(match[0]) : 999;
};

const Body = () => {
  const [listOfRestaurants, setListOfRestaurants] = useState([]);
  const [resHead, setResHead] = useState("");
  const [searchText, setSearchText] = useState("");
  const [activeFilter, setActiveFilter] = useState("all");
  const [selectedCategory, setSelectedCategory] = useState("");

  const navigate = useNavigate();

  useEffect(() => {
    const loadRestaurants = async () => {
      const json = await fetchSwiggyListing();
      const restro = json?.data?.cards.find(
        (item) => item.card?.card?.gridElements?.infoWithStyle?.restaurants
      );
      const restaurants =
        restro?.card?.card?.gridElements?.infoWithStyle?.restaurants || [];

      setListOfRestaurants(restaurants);
      setResHead(
        restro?.card?.card?.header?.title || "Popular Restaurants Near You"
      );
    };

    loadRestaurants();
  }, []);

  const filteredRestaurants = useMemo(() => {
    const query = searchText.trim().toLowerCase();
    const catQuery = selectedCategory.trim().toLowerCase();

    return listOfRestaurants.filter((res) => {
      const info = res?.info || {};
      const nameMatch = (info.name || "").toLowerCase().includes(query);
      const cuisineMatch = (info.cuisines || []).some((c) =>
        c.toLowerCase().includes(query)
      );
      if (query && !nameMatch && !cuisineMatch) {
        return false;
      }

      if (catQuery) {
        const catInName = (info.name || "").toLowerCase().includes(catQuery);
        const catInCuisines = (info.cuisines || []).some((c) =>
          c.toLowerCase().includes(catQuery)
        );
        if (!catInName && !catInCuisines) {
          return false;
        }
      }

      if (activeFilter === "topRated" && (info.avgRating || 0) < 4.3) {
        return false;
      }
      if (
        activeFilter === "fastDelivery" &&
        (info.sla?.deliveryTime || 99) > 25
      ) {
        return false;
      }
      if (
        activeFilter === "budget" &&
        parseCostForTwo(info.costForTwo) > 300
      ) {
        return false;
      }

      return true;
    });
  }, [listOfRestaurants, searchText, activeFilter, selectedCategory]);

  const resetFilters = () => {
    setSearchText("");
    setActiveFilter("all");
    setSelectedCategory("");
  };

  const goToRestaurantMenu = (resId) => {
    navigate(`/restaurant/${resId}`);
  };

  if (listOfRestaurants.length === 0) {
    return <Shimmer />;
  }

  return (
    <div className="bg-slate-50 min-h-screen pb-14">
      {/* Hero / Search Header */}
      <div className="bg-white border-b border-slate-200">
        <div className="w-full max-w-[1600px] mx-auto px-4 sm:px-8 lg:px-12 py-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                Craving something delicious?
              </h1>
              <p className="text-slate-500 mt-1 text-sm sm:text-base">
                Browse top restaurants, explore menus, and order in minutes.
              </p>
            </div>

            <div className="flex items-center gap-2 w-full md:w-[420px]">
              <input
                type="text"
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
                placeholder="Search restaurants or cuisines..."
                className="w-full px-4 py-2.5 rounded-xl border border-slate-300 bg-slate-50 text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:bg-white transition"
              />
              {searchText && (
                <button
                  type="button"
                  onClick={() => setSearchText("")}
                  className="px-3 py-2.5 rounded-xl border border-slate-300 text-slate-600 hover:bg-slate-100 text-sm font-medium"
                >
                  Clear
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Category Carousel */}
      <Categories
        selectedCategory={selectedCategory}
        onSelectCategory={setSelectedCategory}
      />

      {/* Main Restaurant Section */}
      <div className="w-full max-w-[1600px] mx-auto px-4 sm:px-8 lg:px-12 mt-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
              {resHead}
            </h2>
            <p className="text-sm text-slate-500">
              Showing {filteredRestaurants.length} of{" "}
              {listOfRestaurants.length} restaurants
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {FILTERS.map((filter) => (
              <button
                key={filter.id}
                type="button"
                onClick={() => setActiveFilter(filter.id)}
                className={`px-3.5 py-1.5 rounded-full text-sm font-medium border transition ${
                  activeFilter === filter.id
                    ? "bg-slate-900 text-white border-slate-900 shadow-sm"
                    : "bg-white text-slate-700 border-slate-200 hover:border-slate-300 hover:bg-slate-100"
                }`}
              >
                {filter.label}
              </button>
            ))}
            {selectedCategory && (
              <button
                type="button"
                onClick={() => setSelectedCategory("")}
                className="px-3.5 py-1.5 rounded-full text-sm font-medium bg-orange-50 text-orange-600 border border-orange-200 hover:bg-orange-100 transition"
              >
                {selectedCategory} &times;
              </button>
            )}
          </div>
        </div>

        {filteredRestaurants.length === 0 ? (
          <div className="bg-white border border-slate-200 rounded-2xl p-12 text-center shadow-sm">
            <h3 className="text-lg font-bold text-slate-800">
              No matching restaurants found
            </h3>
            <p className="text-slate-500 mt-1 mb-5 text-sm">
              Try clearing your search or switching filters.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="bg-orange-500 hover:bg-orange-600 text-white font-semibold px-5 py-2.5 rounded-xl transition"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-6">
            {filteredRestaurants.map((res) => (
              <div
                key={res.info.id}
                onClick={() => goToRestaurantMenu(res.info.id)}
              >
                <RestaurantCard resData={res} />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Body;
