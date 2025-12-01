import React from "react";
import first from "../assets/first.png";
import second from "../assets/second.png";

import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import { Pagination } from "swiper/modules";

const Reviews = () => {
  const test = [
    {
      title: "Rasalina Willamson",
      post: "Sr. Web Developer",
      image: first,
      description:
        "Consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore eesdt dolore magnesia aliquauis essseipsum suspendisse ultrices gravidaisus comodo viverra maecenas aeeccumsan lacus vel facilisis and the part lot’s of section",
    },
    {
      title: "Joseph Willamson",
      post: "Sr. Dotnet Developer",
      image: second,
      description:
        "Consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore eesdt dolore magnesia aliquauis essseipsum suspendisse ultrices gravidaisus comodo viverra maecenas aeeccumsan lacus vel facilisis and the part lot’s of section",
    },
    {
      title: "Samarth Willamson",
      post: "Sr. Devops Developer",
      image: first,
      description:
        "Consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore eesdt dolore magnesia aliquauis essseipsum suspendisse ultrices gravidaisus comodo viverra maecenas aeeccumsan lacus vel facilisis and the part lot’s of section",
    },
  ];

  return (
    <div className="w-full min-h-[600px] text-center py-15 px-5 md:px-[70px] bg-white">
      {/* Heading */}
      <h3 className="text-pink-600 text-2xl font-bold mb-2">Services</h3>
      <h2 className="text-3xl font-bold text-black tracking-wide mb-12">
        We provide wide range of <br /> Videography Services
      </h2>

      {/* Swiper */}
      <Swiper
        pagination={true}
        modules={[Pagination]}
        spaceBetween={70} 
        breakpoints={{
          640: { slidesPerView: 1 },
          768: { slidesPerView: 2 },
          1024: { slidesPerView: 2 },
        }}
        loop={true}
        className="mySwiper"
      >
        {test.map((elem, index) => (
          <SwiperSlide
            key={index}
            className="px-6 py-8 rounded-2xl bg-red-300 text-center shadow-xl hover:shadow-pink-300 transition-shadow duration-300 mb-12"
          >
            <img
              className="w-24 h-24 m-auto rounded-full object-cover"
              src={elem.image}
              alt={elem.title}
            />
            <h2 className="text-xl font-bold text-black mt-4">{elem.title}</h2>
            <p className="text-zinc-700 mt-2 font-medium">{elem.description}</p>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default Reviews;
