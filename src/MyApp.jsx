import { Router,Routes,Route,Link} from "react-router-dom";
import {Home} from "./pages/Home";
import {About} from "./pages/About";
import {Contact} from "./pages/Contact";

export function MyApp(){
    return (
        <>
        <nav className="fxc bg1"style={{height:"5rem"}}>
            <Link to="/">Home</Link> 
            <Link to="/about">About</Link>
            <Link to="/contact">Contact</Link>
            
            {/* <a href="/contact">Contact</a> */}
                     </nav>
                     <Routes>
                        <Route path="/" element={<Home />}/>
                        <Route path="/about" element={<About />}/>
                        <Route path="/contact" element={<Contact />}/>
                     </Routes>
                     </>
    );
}