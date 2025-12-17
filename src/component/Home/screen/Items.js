import React from "react";
import './Items.css';
import img1 from "./images/s1.webp";
import img2 from "./images/s2.webp";
import img3 from "./images/s3.webp";
import img4 from "./images/s4.webp";
import img5 from "./images/s5.webp";
import img6 from "./images/s6.webp";
import img7 from "./images/s7.webp";
// import Slider from "react-slick";
// import "slick-carousel/slick/slick.css";
// import "slick-carousel/slick/slick-theme.css";

function Items(){
 return(
     <>
     <h1 className="text">THE BEST WAY TO BUY PRODUCTS YOU LOVE</h1>
     <div className="main">
      <div className="div1"><img src={img1} className="div"/><p>Utsav</p></div>
      <div className="div1"><img src={img2} className="div"/><p>Women</p></div>
      <div className="div1"><img src={img3} className="div"/><p>Mag By Titan</p></div>
      <div className="div1"><img src={img4} className="div"/><p>Clocks</p></div>
      <div className="div1"><img src={img5} className="div"/><p>sale</p></div>
      <div className="div1"><img src={img6} className="div"/><p>Kids</p></div>
      <div className="div1"><img src={img7} className="div"/><p>Bestsellers</p></div>
     </div>
     </>
 );
}
export default Items;



// import React from "react";
// import Slider from "react-slick";
// import "slick-carousel/slick/slick.css";
// import "slick-carousel/slick/slick-theme.css";

// const categories = [
//   { name: "Sale", img: "/images/sale.jpg" },
//   { name: "Men", img: "/images/men.jpg" },
//   { name: "Women", img: "/images/women.jpg" },
//   { name: "Mag By Titan", img: "/images/mag.jpg" },
//   { name: "Bestsellers", img: "/images/bestseller.jpg" },
//   { name: "Clocks", img: "/images/clock.jpg" },
//   { name: "Kids", img: "/images/kids.jpg" },
// ];

// export default function CategorySlider() {
//   creonst settings = {
//     infinite: true,
//     slidesToShow: 5,
//     slidesToScroll: 1,
//     autoplay: true,
//     speed: 1000,
//     responsive: [
//       { breakpoint: 768, settings: { slidesToShow: 3 } },
//       { breakpoint: 480, settings: { slidesToShow: 2 } },
//     ],
//   };

//   return (
//     <div className="py-6 text-center bg-white">
//       <h2 className="text-xl font-semibold mb-4">
//         THE BEST WAY TO BUY THE PRODUCTS YOU LOVE
//       </h2>
//       <Slider {...settings}>
//         {categories.map((cat, i) => (
//           <div key={i} className="p-2">
//             <div className="flex flex-col items-center cursor-pointer hover:scale-105 transition-transform">
//               <img
//                 src={cat.img}
//                 alt={cat.name}
//                 className="w-24 h-24 rounded-full object-cover border"
//               />
//               <p className="mt-2 text-sm font-medium">{cat.name}</p>
//             </div>
//           </div>
//         ))}
//       </Slider>
//     </div>
//   );
// }