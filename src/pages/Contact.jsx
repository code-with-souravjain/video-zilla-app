import React, { useState } from "react";
import BannerTitle from "../components/BannerTitle";
import about from "../assets/about.png";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    query: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value, 
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form Data:", formData); // This prints all input values
    // optionally reset form
    // setFormData({ name: "", email: "", phone: "", query: "" });
  };

  return (
    <>
      <BannerTitle title="Contact Us" subtitle="Home | Contact Us" />

      <div className="w-full min-h-screen text-center py-12 bg-white lg:px-[60px]">
        <h3 className="text-pink-600 text-2xl font-bold mb-2">Contact Us</h3>
        <h2 className="text-3xl font-bold text-black tracking-wide">
          We provide Best Service & <br /> 24hrs helpline
        </h2>

        <div className="w-full flex md:flex-row items-center gap-10 lg:gap-16 px-6 md:px-12 lg:px-20 py-16 bg-white">
          <div className="w-full lg:w-1/2 md:text-center lg:text-left">
            <h3 className="text-pink-600 text-lg font-semibold">Contact Us</h3>

            <h2 className="text-3xl md:text-xl md:text-left lg:text-4xl font-bold text-black my-5 tracking-wide">
              We creating a timeless look, <br className="hidden md:block" />
              coupled with a flawless moment
            </h2>

            <form className="w-full" onSubmit={handleSubmit}>
              <label>Enter your Name</label>
              <br />
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="px-3 py-2 border border-black rounded-lg w-80"
              />
              <br />

              <label>Enter your Email</label>
              <br />
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="px-3 py-2 border border-black rounded-lg w-80"
              />
              <br />

              <label>Enter your Phone</label>
              <br />
              <input
                type="text"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                className="px-3 py-2 border border-black rounded-lg w-80"
              />
              <br />

              <label>Enter your Query</label>
              <br />
              <textarea
                name="query"
                value={formData.query}
                onChange={handleChange}
                placeholder="Enter your Query"
                className="border border-black w-80 mt-5 h-24 p-2 rounded-xl"
              ></textarea>
              <br />

              <button className="bg-gradient-to-r from-pink-500 to-purple-500 text-white px-10 py-2 mt-3 rounded-md ml-2 cursor-pointer">
                Submit
              </button>
            </form>
          </div>

          {/* Image Section */}
          <div className="w-full lg:w-1/2 flex justify-center">
            <img
              src={about}
              alt="About Us"
              className="w-full max-w-md lg:max-w-none object-cover"
            />
          </div>
        </div>
      </div>
    </>
  );
};

export default Contact;
