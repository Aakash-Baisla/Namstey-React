
import { useParams, useLocation } from "react-router-dom";
import useRestaurantMenu from "../utils/useRestaurantMenu";

const RestaurantMenu = () => {
  // const [resInfo, setResInfo] = useState(null);
  const { resId } = useParams();
  const location = useLocation();

  const passedRes = location.state?.restaurantData;

  // useEffect(() => {
  //   if (!resId) return;
  //   fetchMenu();
  // }, [resId]);

  // const fetchMenu = async () => {
  //   try {
  //     const res = await fetch(
  //       `/dapi/menu/pl?page-type=REGULAR_MENU&complete-menu=true&lat=12.9351929&lng=77.62448069999999&restaurantId=${resId}`
  //     );
  //     const text = await res.text();
  //     const json = text ? JSON.parse(text) : null;

  //     setResInfo(json?.data?.cards ? json.data : menuData.data);
  //   } catch (error) {
  //     setResInfo(menuData.data);
  //   }
  // };

  const resInfo = useRestaurantMenu(resId)
  const apiInfo =
    resInfo?.cards?.find((c) => c?.card?.card?.info)?.card?.card?.info || {};

  const name = passedRes?.name || apiInfo.name || "Restaurant";
  const cuisines = passedRes?.cuisines || apiInfo.cuisines || [];
  const costForTwoMessage =
    passedRes?.costForTwo || passedRes?.costForTwoString || apiInfo.costForTwoMessage || "";
  const avgRating = passedRes?.avgRating || apiInfo.avgRating || "";

  const categories =
    resInfo?.cards
      ?.find((c) => c?.groupedCard)
      ?.groupedCard?.cardGroupMap?.REGULAR?.cards?.filter(
        (c) => c?.card?.card?.itemCards
      ) || [];

  return (
    <div className="menu">
      <h1>{name}</h1>
      <h3>
        {cuisines.join(", ")} - {costForTwoMessage} - ⭐ {avgRating}
      </h3>
      <h2>Menu</h2>
      {categories.map((category, idx) => {
        const { title, itemCards } = category.card.card;
        return (
          <div key={title || idx}>
            <h3>
              {title} ({itemCards.length})
            </h3>
            <ul>
              {itemCards.map((item, itemIdx) => {
                const info = item?.card?.info || {};
                const rawPrice = info.price ?? info.defaultPrice ?? 0;
                return (
                  <li key={info.id || itemIdx}>
                    {info.name} - ₹{rawPrice / 100}
                  </li>
                );
              })}
            </ul>
          </div>
        );
      })}
    </div>
  );
};

export default RestaurantMenu;