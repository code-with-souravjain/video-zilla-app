import React from 'react'
import Button from './Button'
import banner from "../assets/banner.png"
import homebanner from "../assets/homebanner.png"
import homebanner2 from "../assets/homebanner2.png"

const Banner = () => {
  return (
    <div className="w-full min-h-screen flex flex-col lg:flex-row items-center justify-center gap-10 px-6 md:px-12 lg:px-20 py-16 bg-[#f9f0f3]">

      {/* LEFT TEXT SECTION */}
      <div className="w-full lg:w-1/2 md:text-center lg:text-left">
        
        <div className="bg-white w-fit lg:mx-0 px-6 py-2 rounded-lg shadow-sm">
          <h3 className="text-pink-600 font-bold text-lg">We capture your memories</h3>
        </div>

        <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-black mt-6 tracking-wide tracking-10 md:leading-16 border-l-4
         border-pink-600 pl-4 lg:pl-8">
          A New perspective <br /> 
          of moments, with <br /> 
          wings your stories
        </h1>

        <p className="mt-5 text-md md:text-lg text-zinc-800 font-medium leading-7">
          We take pictures to record our vision of the world. 
          What happens inside your mind can happen inside a camera!
        </p>

        <div className="mt-6">
          <Button title="Book Now" />
        </div>
      </div>

      {/* RIGHT IMAGE SECTION */}
      <div className="w-full lg:w-1/2 flex justify-center relative">
        <img
          src={banner}
          alt="Banner Visual"
          className="w-full max-w-md lg:max-w-xl object-contain"
        />
         <div className='absolute top-30 right-0 md:top-30 md:right-5 p-2.5 md:p-4 bg-white w-20 h-20  rounded-xl homeanimate'>
           <img src={homebanner}  />
         </div>
         <div className='absolute top-5 left-0 md:top-10 md:left-0 p-2 md:p-4 bg-white w-20 h-20  rounded-xl homeanimate'>
           <img src={homebanner2} />
         </div>
      </div>

    </div>
  )
}

export default Banner
