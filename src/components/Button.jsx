import React from "react";

const Button = ({ title }) => {
  return (
    <button
      className=" px-6
        md:px-10 py-3 rounded-full text-white font-semibold
        shadow-custom bg-gradient-to-r from-[#f3527c] to-[#994e8f]
        transition duration-300  hover:opacity-90 cursor-pointer
      "
    >
      {title}
    </button>
  );
};

export default Button;
