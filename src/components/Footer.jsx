import React from "react";
import { FaFacebookF, FaInstagram, FaTwitter, FaLinkedinIn } from "react-icons/fa";
import { MdEmail, MdPhone, MdLocationOn } from "react-icons/md";

const Footer = () => {
  return (
    <footer className="bg-[#0F1114] text-white py-16 px-6 md:px-16">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">
        
        {/* Left Section */}
        <div>
          <h1 className="text-4xl font-bold">
            <span className="text-pink-500">Video</span>
            <span className="bg-gradient-to-r from-pink-500 to-purple-500 text-white px-2 py-1 rounded-md ml-2">Zilla</span>
          </h1>

          <p className="text-gray-300 mt-4 leading-7">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Minus quasi perspiciatis voluptatum, facilis cum, similique incidunt at accusamus, animi voluptas reiciendis. Provident doloremque accusantium doloribus voluptatem magnam minima pariatur error. Praesentium nemo beatae nihil aut.
          </p>

          <h4 className="mt-6 font-semibold text-lg">Social Network</h4>

          <div className="flex items-center gap-3 mt-4">
            <div className="w-10 h-10 bg-pink-500 rounded-full flex items-center justify-center cursor-pointer hover:bg-pink-400">
              <FaFacebookF />
            </div>
            <div className="w-10 h-10 bg-pink-500 rounded-full flex items-center justify-center cursor-pointer hover:bg-pink-400">
              <FaInstagram />
            </div>
            <div className="w-10 h-10 bg-pink-500 rounded-full flex items-center justify-center cursor-pointer hover:bg-pink-400">
              <FaTwitter />
            </div>
            <div className="w-10 h-10 bg-pink-500 rounded-full flex items-center justify-center cursor-pointer hover:bg-pink-400">
              <FaLinkedinIn />
            </div>
          </div>
        </div>

        {/* Services Section */}
        <div className="md:pl-10">
          <h3 className="text-xl font-semibold">Our Services</h3>
          <div className="w-20 h-[2px] bg-gray-500 mt-1"></div>

          <div className="grid grid-cols-2 gap-x-5 gap-y-2 mt-5 text-gray-300">
            <p>• Events</p>
            <p>• Product</p>
            <p>• Brand Documentary</p>
            <p>• Wedding</p>
            <p>• Drone</p>
            <p>• Awareness Videos</p>
            <p>• Documentary Films</p>
            <p>• Promotional Videos</p>
            <p>• Tutorial Videos</p>
            <p>• Animation</p>
            <p>• Interviews</p>
            <p>• Webinars</p>
            <p>• Review</p>
            <p>• B2b Videos</p>
          </div>
        </div>

        {/* Contact Section */}
        <div>
          <h3 className="text-xl font-semibold">Keep In Touch</h3>
          <div className="w-24 h-[2px] bg-gray-500 mt-1"></div>

          <div className="mt-6 space-y-5">
            <div className="flex gap-4">
              <MdEmail className="text-pink-500 text-2xl" />
              <div>
                <h4 className="font-semibold">Mail Us</h4>
                <p className="text-gray-300">videozilla@example.com</p>
              </div>
            </div>

            <div className="flex gap-4">
              <MdPhone className="text-pink-500 text-2xl" />
              <div>
                <h4 className="font-semibold">Contact Number</h4>
                <p className="text-gray-300">+01 (10875-00001)</p>
              </div>
            </div>

            <div className="flex gap-4">
              <MdLocationOn className="text-pink-500 text-2xl" />
              <div>
                <h4 className="font-semibold">Our Location</h4>
                <p className="text-gray-300 leading-6">
                  99, Videozilla address here example address dummy, Australia
                </p>
              </div>
            </div>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
