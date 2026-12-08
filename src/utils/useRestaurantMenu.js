import { useEffect,useState } from "react";
import menuData from "../utils/menuData.json"
const useRestaurantMenu= (resId)=>{
    const[resInfo, setResInfo] = useState(null);
    
    useEffect(() => {
    if (!resId) return;
    fetchMenu();
  }, [resId]);

  const fetchMenu = async () => {
    try {
      const res = await fetch(
        `/dapi/menu/pl?page-type=REGULAR_MENU&complete-menu=true&lat=12.9351929&lng=77.62448069999999&restaurantId=${resId}`
      );
      const text = await res.text();
      const json = text ? JSON.parse(text) : null;

      setResInfo(json?.data?.cards ? json.data : menuData.data);
    } catch (error) {
      setResInfo(menuData.data);
    }

  };
  return resInfo
}

export default useRestaurantMenu