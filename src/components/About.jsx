import React from 'react'
import about from "../assets/about.png"
import Button from './Button'
import AboutCounter from './AboutCounter'

const About = () => {
  return (
    <div className="w-full flex md:flex-row items-center gap-10 lg:gap-16 px-6 md:px-12 lg:px-20 py-16 bg-white">

      {/* Text Section */}
      <div className="w-full lg:w-1/2 md:text-center lg:text-left">
        <h3 className="text-pink-600 text-lg font-semibold">About Us</h3>

        <h2 className="text-3xl md:text-xl md:text-left lg:text-4xl font-bold text-black mt-3 tracking-wide">
          We creating a timeless look, <br className="hidden md:block" />
          coupled with a flawless moment
        </h2> 

        <p className="my-5 text-md text-left text-zinc-600 leading-7">
          Consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore eesdt 
          doloesre magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco 
          laoris niseii ut aliquip ex ea commodo consequat.
        </p>

        {/* Counter */}
        <div className="my-6">
          <AboutCounter />
        </div>

        <Button title="Explore More" />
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
  )
}

export default About
