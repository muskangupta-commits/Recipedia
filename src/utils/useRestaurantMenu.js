import { useEffect, useState, useCallback } from "react";
import { getCorsHeaders, getMockMenuByResId } from "./swiggyClient";

const useRestaurantMenu = (resId) => {
  const [resInfo, setResInfo] = useState(null);

  const fetchData = useCallback(async () => {
    try {
      const data = await fetch(
        "https://proxy.cors.sh/https://www.swiggy.com/dapi/menu/pl?page-type=REGULAR_MENU&complete-menu=true&lat=12.9352403&lng=77.624532&restaurantId=" +
          resId,
        {
          headers: getCorsHeaders(),
        }
      );

      if (!data.ok) {
        throw new Error(`HTTP ${data.status}`);
      }

      const json = await data.json();
      if (!json?.data?.cards) {
        throw new Error("Invalid menu payload");
      }
      setResInfo(json.data);
    } catch (err) {
      setResInfo(getMockMenuByResId(resId));
    }
  }, [resId]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  return resInfo;
};

export default useRestaurantMenu;
