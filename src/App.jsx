import { BrowserRouter, Routes, Route } from "react-router-dom";

import { Home } from "./src1/pages/Home";
import { About } from "./src1/pages/About";
import { Product } from "./src1/pages/Product";
import { Layout } from "./src1/Components/Layout";
import { Product1 } from "./src1/pages/Product1";
import { Product2 } from "./src1/pages/Product2";
import { Product3 } from "./src1/pages/Product3";
import { P404 } from "./src1/pages/P404";
// Note: If you are inside the "src" directory, you must use "../src1" to step out 
// and reach "src1". Fix this path if you get an import resolution error:
import { ProtectedRouter } from "./src1/pages/ProtectedRouter";
import { Products } from "./Products"; 
import { ProductList } from "./ProductList";
import { StoreApp } from "./src1/StoreApp";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
export function App() {
    return(
        <div>
            <BrowserRouter>
            <Layout/>
            <Routes>
                <Route path="/" element ={<Home/>}/>
                <Route path="/about" element ={<About/>}/>
                {/* <Route element={<ProtectedRoutes/>}>
                   <Route path="/products" element ={<Product/>}> */}


                   {/* <Route index element={<Product1/>}/>//for defaulty product1 page at product */}
                   
                   
                   {/* <Route path="product1" element={<Product1/>}/>// for separately product page text and product page text if we click product1 then product1 will open otherwise product page will open
                       <Route path="product2" element ={<Product2/>}/>
                       <Route path="product3" element ={<Product3/>}/>
                    </Route> */}
                <Route path="/products" element={<Products/>}>
                <Route index element={<p>Products</p>}/>
                <Route path=":category" element={<ProductList/>}/>
                </Route>
                <Route path="/store" element={<StoreApp />} />
                <Route path="/login" element={<h2>Login</h2>}/>
                <Route path="*" element={<P404/>}/>
            </Routes>
        </BrowserRouter>
        </div>
    );
}
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>
);
