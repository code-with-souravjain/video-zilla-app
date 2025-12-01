import React from "react";
import Gall1 from "../assets/gall1.jpg";
import Gall2 from "../assets/gall2.jpg";
import Gall3 from "../assets/gall3.jpg";
import Gall4 from "../assets/gall4.jpg";
import Gall5 from "../assets/gall5.jpg";
import Gall6 from "../assets/gall6.jpg";
import Gall7 from "../assets/gall7.jpg";
import Gall8 from "../assets/gall8.jpg";
import BannerTitle from "../components/BannerTitle";
import { FaInstagram } from "react-icons/fa";
import MySlider from "../components/MySlider";

const Gallery = () => {
  const GalleryImages = [
    { id: 1, img: Gall1 },
    { id: 2, img: Gall2 },
    { id: 3, img: Gall3 },
    { id: 4, img: Gall4 },
    { id: 5, img: Gall5 },
    { id: 6, img: Gall6 },
    { id: 7, img: Gall7 },
    { id: 8, img: Gall8 },
  ];

  return (
    <>
      <BannerTitle title="Gallery" subtitle="Home | Gallery" />
      <div className="w-full min-h-screen text-center py-12 bg-white md:px-[70px]">
        <h3 className="text-pink-600 text-2xl font-bold mb-2">Our Gallery</h3>
        <h2 className="text-3xl font-bold text-black tracking-wide">
          We provide wide range of <br /> Videography Services
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 p-4 my-10">
          {GalleryImages.map((item) => (
            <div
              key={item.id}
              className="relative group w-full h-full overflow-hidden rounded-lg"
            >
              {/* Image */}
              <img
                src={item.img}
                className="w-full h-auto rounded-lg duration-300"
                alt=""
              />

              {/* Light Black Overlay */}
              <div className="  absolute inset-0  bg-black opacity-0  group-hover:opacity-70  duration-300"></div>

              {/* Instagram Icon */}
              <div className=" absolute inset-0  flex items-center justify-center  text-white text-4xl  opacity-0  group-hover:opacity-100 duration-300 ">
                <FaInstagram className="w-25 h-25 cursor-pointer" />
              </div>
            </div>
          ))}
        </div>

        <MySlider items={GalleryImages} />
      </div>
    </>
  );
};

export default Gallery;
