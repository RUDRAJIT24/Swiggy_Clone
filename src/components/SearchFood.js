import { useState,useEffect } from "react";
import { useParams } from "react-router-dom"


export default function SearchFood() {

    const {id} = useParams();

    const [food, setFood] = useState("");
    const [RestData, setRestData] = useState(null);

    useEffect(()=>{
                async function fetchData() {
                    
                   const proxyServer = "https://cors-anywhere.herokuapp.com/" 
                   const swiggyAPI = `https://www.swiggy.com/dapi/menu/pl?page-type=REGULAR_MENU&complete-menu=true&lat=22.619337&lng=88.409296&restaurantId=${id}`
                   const response = await fetch(proxyServer + swiggyAPI);
                   const data = await response.json();
                   const tempData = data?.data?.cards[4]?.groupedCard?.cardGroupMap?.REGULAR?.cards;
                   const filteredData = tempData?.filter((items)=>'title' in items?.card?.card)
                   setRestData(filteredData);
                }
            
                fetchData();
        },[])


    return (
        <div className="w-[80%] mx-auto mt-20">
            <input className="w-full pl-10 py-4 text-2xl rounded-4xl bg-gray-200" placeholder="Search here" onChange={(e)=>setFood(e.target.value)}></input>
        </div>
    )
}