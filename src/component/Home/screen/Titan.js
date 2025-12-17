
import { Routes, Route } from "react-router-dom";
import { BrowserRouter } from 'react-router-dom';

import Navbar from "./Navbar";
import Slider from "./Slider";
import Fashion from "./Fashion";
import Items from "./Items";
import Testimonials from "./Testimonials";
import ThreeSlider from "./ThreeSlider";
import Collections from "./Collections";
import Movement from './Movement';
import Wishlist from './Wishlist';
import Brand from "./Brand";
import Footer from "./Footer";
function Titan() {
  return (
    <div className="Titan">
       <BrowserRouter>
      <Navbar />
    <Slider />
    <Fashion />
    <Items />
    <Testimonials />
    <ThreeSlider />
    <Collections />
    <Movement />
    <Brand />
    <Footer />
  
    
    
      <Routes>
        <Route path="#" element={<Wishlist />} />
      </Routes>
    
    </BrowserRouter>
    </div>
  );
}


export default Titan;
