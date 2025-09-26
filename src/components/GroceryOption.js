import { GroceryGridCard } from "../Utils/Grocery"
import GroceryCard from "./GroceryCard"

export default function GroceryOption() {
    return (
        <div className="mt-30 w-[80%] container mx-auto">  
            <h1 className="text-2xl font-bold ">Shop groceries on Instamart</h1>
            <div className="container mx-auto flex flex-nowrap overflow-x-auto mt-10 gap-6">
            {
                GroceryGridCard.map((foodData)=><GroceryCard key={foodData.id} foodData={foodData}/>)
            }
            </div>
        </div>
    )
}