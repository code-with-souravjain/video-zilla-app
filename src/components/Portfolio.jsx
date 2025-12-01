import React from "react";
import Slider1 from "../assets/slider1.jpg";
import Slider2 from "../assets/slider2.jpg";
import Slider3 from "../assets/slider3.jpg";
import Slider4 from "../assets/slider4.jpg";
import Slider5 from "../assets/slider5.jpg";


import MySlider from "./MySlider";


const Portfolio = () => {

    const port = [
       { id: 1, img: Slider1 },
       { id: 2, img: Slider2 },
       { id: 3, img: Slider3 },
       { id: 4, img: Slider4 },
       { id: 5, img: Slider5 },
     ];

  return (
    <div className="w-full min-h-screen text-center py-12 bg-white lg:px-[60px]">
      <h3 className="text-pink-600 text-2xl font-bold mb-2">Portfolio Slider</h3>
      <h2 className="text-3xl font-bold text-black tracking-wide mb-15">
        Lorem ipsum dolor sit, amet consectetur adipisicing elit.  <br /> Reprehenderit, non! 24hrs helpline
      </h2>

      <MySlider items = {port} />
    </div>
  );
};

export default Portfolio;
