import React from 'react'
import Backimage from "../assets/backimage.jpg"

const BannerTitle = ({ title, subtitle }) => {
  return (
    <div className="w-full overflow-hidden relative">
      <img
        src={Backimage}
        className="w-full h-[250px] object-full"
        alt=""
      />

      <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
        <h1 className="text-6xl font-bold text-black">{title}</h1>
        {subtitle && (
          <p className="text-lg mt-2 text-black">
            {subtitle}
          </p>
        )}
      </div>
    </div>
  )
}

export default BannerTitle
