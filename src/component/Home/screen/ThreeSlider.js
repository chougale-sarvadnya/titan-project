import React from "react";
import './Trackorder.css';

import img1 from './images/b1.webp';
import img2 from './images/b2.webp';
import img3 from './images/b3.jpg';
import img4 from './images/b4.webp';
import img5 from './images/b5.webp';
import img6 from './images/b6.webp';

const ThreeSlider = () => {
  return (
    <div id="titanBanner" className="carousel slide" data-bs-ride="carousel">
       <h3 class="text3">NEW ARRIVALS</h3>
      <div className="carousel-inner">

        {/* Slide with 3 images */}
        <div className="carousel-item active">
          <div className="d-flex">
            <img src={img1} className="w-33 im" style={{ width: "33%", height: "auto" }} alt="" />
            <img src={img2} className="w-33 im" style={{ width: "33%", height: "auto" }} alt="" />
            <img src={img3} className="w-33 im" style={{ width: "33%", height: "auto" }} alt="" />
          </div>
        </div>

      
        <div className="carousel-item">
          <div className="d-flex">
            <img src={img4} className="w-33 im"style={{ width: "33%" }} alt="" />
            <img src={img5} className="w-33 im"style={{ width: "33%" }} alt="" />
            <img src={img6} className="w-33 im"style={{ width: "33%" }} alt="" />
          </div>
        </div>
      

      </div>

      {/* Controls */}
      <button
        className="carousel-control-prev"
        type="button"
        data-bs-target="#titanBanner"
        data-bs-slide="prev"
      >
        <span className="carousel-control-prev-icon"></span>
      </button>

      <button
        className="carousel-control-next"
        type="button"
        data-bs-target="#titanBanner"
        data-bs-slide="next"
      >
        <span className="carousel-control-next-icon"></span>
      </button>
    </div>
  );
};

export default ThreeSlider;