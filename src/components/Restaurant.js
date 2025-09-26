import { useEffect, useState } from "react"
import RestCard from "./RestCard";
import Shimmer from "./Shimmer";

export default function Restaurant() {

    const [RestData, setRestData] = useState([]);

    useEffect(()=>{
        async function fetchData() {
            
           const proxyServer = "https://cors-anywhere.herokuapp.com/" 
           const swiggyAPI = "https://www.swiggy.com/dapi/restaurants/list/v5?lat=22.619337&lng=88.409296&is-seo-homepage-enabled=true"
           const response = await fetch(proxyServer + swiggyAPI);
           const data = await response.json();
           setRestData(data?.data?.cards[1]?.card?.card?.gridElements?.infoWithStyle?.restaurants);
        }
        fetchData();
    },[])

    console.log(RestData);

    // Shimmer UI
    if(RestData.length === 0) {
        return <Shimmer/>
    }
    
    return (
    
        <div className="flex flex-wrap w-[80%] mx-auto mt-20 gap-5">
            {
                RestData?.map((restInfo)=><RestCard key={restInfo?.info?.id} restInfo={restInfo}/>)
            }
        </div>
    )
}