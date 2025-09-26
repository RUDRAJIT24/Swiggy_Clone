import react from "react";
import ReactDOM from "react-dom/client";
import Home from "./components/Home";
import Restaurant from "./components/Restaurant";
import {BrowserRouter, Route, Routes} from "react-router-dom";
import RestaurantMenu from "./components/RestaurantMenu";
import SearchFood from "./components/SearchFood";
import SecondaryHome from "./components/SecondaryHome";
import { store } from "./Stored/stores";
import { Provider } from "react-redux";
import Checkout from "./components/Checkout";



function App() {

    return (
        <>
            <Provider store={store}>
                <BrowserRouter>
                    <Routes>
                        <Route path="/" element={<Home/>}/>
                        <Route element={<SecondaryHome/>}>
                            <Route path="/restaurant" element={<Restaurant/>}/>
                            <Route path="/city/kolkata/:id" element={<RestaurantMenu/>}/>
                            <Route path="/city/kolkata/:id/search" element={<SearchFood/>}></Route>
                        </Route>
                        <Route path="/Checkout" element={<Checkout/>}/>
                    </Routes>
                </BrowserRouter>
            </Provider>
        </>
    )
}


ReactDOM.createRoot(document.getElementById('root')).render(<App/>);