import { imageGridCards } from "../Utils/FoodData"
import FoodCard from "./FoodCard"

export default function FoodOption() {
    return (
        <div  className="mt-30 w-[80%] container mx-auto">
            <h2 className="text-2xl font-bold">Order our best food options</h2>
            <div className="container mx-auto flex flex-wrap mt-10 gap-6">
            {
                imageGridCards.map((foodData)=><FoodCard key={foodData.id} foodData={foodData}/>)
            }
            </div>
        </div>
    )
}



