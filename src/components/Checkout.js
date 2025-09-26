import { useSelector } from "react-redux"

export default function Checkout() {

    const items = useSelector(state=>state.cartSlice.items);

    return (
        <div>
            {
                items.map((value, index) => (
                <div key={value.id || index} className="text-5xl">
                    {value.name}
                </div>
))
            }
        </div>
    )
}