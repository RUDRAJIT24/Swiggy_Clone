import { useParams } from "react-router"
import { useEffect, useState } from "react"
import MenuCard from "./MenuCard"
import { Link } from "react-router-dom";


export default function RestaurantMenu() {

    let {id} = useParams();
    const [selected, setSelected] = useState(null);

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


    // console.log(RestData);

    
    return (

        <div>

            <div className="w-[80%] mx-auto mt-20 mb-20">
                <Link to={`/city/kolkata/${id}/search`}>
                <p className="w-full text-center py-4 rounded-4xl bg-gray-200 text-2xl">Search for dishes</p>
                </Link>
            </div>

            <div className="w-[80%] mx-auto mt-20 mb-20">
                <button className={`text-2xl py-2 px-8 mr-4 border rounded-2xl cursor-pointer ${selected==="veg"?"bg-green-600":"bg-gray-300"} `} onClick={()=>setSelected(selected === 'veg' ? null:'veg')}>Veg</button>
                <button className={`text-2xl py-2 px-4 border rounded-2xl cursor-pointer ${selected==="nonveg"?"bg-red-500":"bg-gray-300"}`} onClick={()=>setSelected(selected === 'nonveg' ? null:'nonveg')}>Non Veg</button>
            </div>

            <div className="w-[80%] mx-auto mt-20">
                {
                    RestData?.map((menuItems)=><MenuCard key={menuItems?.card?.card?.title} menuItems={menuItems?.card?.card} foodSelected={selected}/>)
                }
            </div>
        </div>
    )

}