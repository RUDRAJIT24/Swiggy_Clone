import { dineoutRestaurants } from "../Utils/DineData";
import DineCard from "./DineCard";

export default function DineOption() {
    return (
        <div className="mt-30 w-[80%] container mx-auto mb-20">  
            <p className="text-2xl font-bold ">Discover best restuarants on Dineout</p>
            <div className="container mx-auto flex flex-nowrap overflow-x-auto mt-10 gap-4">
            {
                dineoutRestaurants.map((ResData)=><DineCard key={ResData?.info?.id} ResData={ResData}/>)
            }
            </div>
        </div>
    )
}