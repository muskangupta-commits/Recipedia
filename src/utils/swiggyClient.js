import ResCardMock from "../Mocks/ResCard.json";

const SWIGGY_LISTING_URL =
  "https://proxy.cors.sh/https://www.swiggy.com/dapi/restaurants/list/v5?lat=12.9352403&lng=77.624532&is-seo-homepage-enabled=true&page_type=DESKTOP_WEB_LISTING";

const DEFAULT_CORS_API_KEY = "temp_30ab0b2006237d8f81f9982b7db77f63";

export const getCorsHeaders = () => ({
  "x-cors-api-key": process.env.REACT_APP_CORS_API_KEY || DEFAULT_CORS_API_KEY,
});

/**
 * Fetches the Swiggy restaurant listing, falling back to local mock data
 * if the CORS proxy or network request fails.
 */
export const fetchSwiggyListing = async () => {
  try {
    const response = await fetch(SWIGGY_LISTING_URL, {
      headers: getCorsHeaders(),
    });
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
    const json = await response.json();
    if (!json?.data?.cards) {
      throw new Error("Invalid Swiggy listing payload");
    }
    return json;
  } catch (err) {
    return ResCardMock;
  }
};

const buildMenuCategories = (restaurantInfo) => {
  const name = restaurantInfo?.name || "Recipedia Kitchen";
  const cuisines = restaurantInfo?.cuisines || ["Indian", "Snacks"];
  const primaryCuisine = cuisines[0] || "Specials";
  const baseId = restaurantInfo?.id || "1000";
  const imgId = restaurantInfo?.cloudinaryImageId || "";

  const makeItem = (suffix, itemName, priceRupees, rating, ratingCount, description, isVeg = true) => ({
    card: {
      info: {
        id: `${baseId}-${suffix}`,
        name: itemName,
        price: priceRupees * 100,
        description,
        imageId: imgId,
        isVeg: isVeg ? 1 : 0,
        ratings: {
          aggregatedRating: {
            rating: String(rating),
            ratingCountV2: String(ratingCount),
          },
        },
      },
    },
  });

  return [
    {
      card: {
        card: {
          "@type": "type.googleapis.com/swiggy.presentation.food.v2.ItemCategory",
          title: `Recommended (${primaryCuisine})`,
          itemCards: [
            makeItem(
              "rec-1",
              `${name} Signature ${primaryCuisine} Bowl`,
              249,
              4.6,
              320,
              `Chef's signature ${primaryCuisine.toLowerCase()} preparation crafted fresh with aromatic spices and house sauces.`,
              true
            ),
            makeItem(
              "rec-2",
              `Classic ${primaryCuisine} Combo`,
              299,
              4.4,
              210,
              "A wholesome single-meal combo served with signature dips and crispy sides.",
              false
            ),
            makeItem(
              "rec-3",
              "Crispy Loaded Starters",
              189,
              4.3,
              145,
              "Golden-fried bite-sized starters tossed in herb seasoning and tangy glaze.",
              true
            ),
          ],
        },
      },
    },
    {
      card: {
        card: {
          "@type": "type.googleapis.com/swiggy.presentation.food.v2.ItemCategory",
          title: "Main Course & Meals",
          itemCards: [
            makeItem(
              "main-1",
              `Special ${primaryCuisine} Platter`,
              349,
              4.5,
              190,
              "Generous sharing platter featuring house-favorite mains and accompaniments.",
              true
            ),
            makeItem(
              "main-2",
              "Smoky Grilled Deluxe Meal",
              379,
              4.4,
              128,
              "Slow-cooked spiced protein served with fragrant sides and garlic dip.",
              false
            ),
          ],
        },
      },
    },
    {
      card: {
        card: {
          "@type": "type.googleapis.com/swiggy.presentation.food.v2.ItemCategory",
          title: "Beverages & Desserts",
          itemCards: [
            makeItem(
              "bev-1",
              "Iced Mint Cooler",
              99,
              4.5,
              95,
              "Refreshing chilled citrus & mint cooler to pair with your meal.",
              true
            ),
            makeItem(
              "des-1",
              "Warm Chocolate Brownie",
              149,
              4.7,
              260,
              "Rich fudgy dark-chocolate brownie served warm.",
              true
            ),
          ],
        },
      },
    },
  ];
};

/**
 * Builds a Swiggy-compatible menu payload from local mock restaurant data
 * so every restaurant card opens a working menu even when the live proxy is unavailable.
 */
export const getMockMenuByResId = (resId) => {
  const restaurantCard = ResCardMock?.data?.cards?.find(
    (item) => item?.card?.card?.gridElements?.infoWithStyle?.restaurants
  );
  const restaurants =
    restaurantCard?.card?.card?.gridElements?.infoWithStyle?.restaurants || [];

  const matched =
    restaurants.find((r) => String(r?.info?.id) === String(resId))?.info ||
    restaurants[0]?.info;

  if (!matched) {
    return null;
  }

  return {
    cards: [
      {
        card: {
          card: {
            info: {
              ...matched,
              city: "Bengaluru",
              costForTwoMessage: matched.costForTwo || "₹300 for two",
              feeDetails: { message: "Free delivery on orders above ₹199" },
              totalRatingsString: matched.totalRatingsString || "1K+ ratings",
            },
          },
        },
      },
      {
        groupedCard: {
          cardGroupMap: {
            REGULAR: {
              cards: buildMenuCategories(matched),
            },
          },
        },
      },
    ],
  };
};
