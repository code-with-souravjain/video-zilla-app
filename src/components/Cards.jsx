import React from "react";
import { FaArrowRightLong } from "react-icons/fa6";

import animation from "../assets/animation.png";
import aware from "../assets/aware.png";
import b2b from "../assets/b2b.png";
import brand from "../assets/brand.png";
import film from "../assets/film.png";
import event from "../assets/event.png";
import interview from "../assets/interview.png";
import pramosion from "../assets/pramosion.png";

const Cards = () => {
  const services = [
    {
      title: "Animation Videography",
      image: animation,
      description: "Libero ullamcorper malesuada proin nunc quis suspen.",
    },
    {
      title: "Awareness Videos",
      image: aware,
      description: "Ellamcorper malesuada proin libero nunc quis suspen.",
    },
    {
      title: "B2B Videos Videography",
      image: b2b,
      description: "Suspen ullamcorper malesuada proin libero nunc quis.",
    },
    {
      title: "Brand Documentary",
      image: brand,
      description: "Lalesuada ullamcorper proin libero nunc quis suspen.",
    },
    {
      title: "Events Videography",
      image: event,
      description: "Allamcorper malesuada proin libero nunc quis suspen.",
    },
    {
      title: "Documentary Films",
      image: film,
      description: "Yllamcorper malesuada proin libero nunc quis suspen.",
    },
    {
      title: "Interviews Videography",
      image: interview,
      description: "Cllamcorper malesuada proin libero nunc quis suspen.",
    },
    {
      title: "Promotional Videos",
      image: pramosion,
      description: "Nllamcorper malesuada proin libero nunc quis suspen.",
    },
  ];

  return (
    <div className="w-full min-h-screen text-center py-15 bg-[#f7f3f4] px-4">
      <h3 className="text-pink-600 text-2xl font-bold mb-2">Services</h3>
      <h2 className="text-3xl font-bold text-black tracking-wide">
        We provide wide range of <br /> Videography Services
      </h2>

      {/* <div className="flex flex-nowrap gap-6 mt-10 overflow-x-auto px-4"> */}
      <div className="flex flex-wrap gap-8 justify-center mt-15 px-4 ">
        {services.map((elem, index) => (
          <div
            key={index}
            className="px-4 py-5  rounded-2xl bg-white p-3 text-center w-80 shrink-0 
            hover-text-[#f3527c]"
          >
            <img className="w-25 h-25 m-auto" src={elem.image} alt="" />
            <h2 className="text-xl font-bold text-black mt-3">{elem.title}</h2>
            <p className="text-zinc-700 mt-2 font-semibold">
              {elem.description}
            </p>

            <button className="group flex cursor-pointer items-center gap-2 mx-auto mt-3 text-zinc-900 font-semibold hover:text-pink-600">
              Read More
              <FaArrowRightLong className=" duration-300 group-hover:translate-x-2" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Cards;
