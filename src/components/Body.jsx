import RestaurantCard from "./RestaurantCard";
import resList from "../utils/mockData";
import { useEffect, useState } from "react";


const Body = ()=>{
  const [list,setlist] = useState(resList)

  // useEffect(()=>{
  //   fetchData()
  // },[])

  // const fetchData = async ()=>{
  //   const data = await fetch("https://www.swiggy.com/dapi/restaurants/list/v5?lat=12.9351929&lng=77.62448069999999&page_type=DESKTOP_WEB_LISTING")
  //   const json = await data.json()
  //   console.log(json)
  //   setlist(json.data.cards)
  // }
  

  return (
    <div className="body">
      <div className="filter">
        <button className="filter-btn" onClick={()=>{
          let listofres = list.filter(
            (res)=> res.data.avgRating > 4)
            setlist(listofres)
          }}>Top Rated Restaurant</button>
      </div>
      <div className="res-container">
        {list.map((restaurant) => (
          <RestaurantCard key={restaurant.data.id} resData={restaurant} />
        ))}
      </div>
    </div>
  )
}

export default Body