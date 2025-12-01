import React, { useState } from 'react'
import ctaimage from "../assets/ctaimage.jpg"
import { FaPlay } from "react-icons/fa6";

const CalltoAction = () => {
  const [showVideo, setShowVideo] = useState(false);

  return (
    <div className="w-full py-5 my-5 relative overflow-hidden">

      {/* Background Image */}
      <img src={ctaimage} className="w-full h-[250px] md:h-[500px] object-cover" />

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/60"></div>

      {/* Heading */}
      <h1 className="absolute top-1/4 left-1/2 -translate-x-1/2 
                     text-white text-xl md:text-4xl font-semibold text-center md:px-4">
        Best way to capture all your events <br /> in a single moment.
      </h1>

      {/* Play Button */}
      <div
        onClick={() => setShowVideo(true)}
        className="cursor-pointer absolute top-1/2 left-1/2 
                   -translate-x-1/2 -translate-y-1/2 zoom-in"
      >
       <div className='w-30 h-30 bg-white/20 rounded-full flex items-center justify-center '>
        <div className='w-24 h-24 bg-white/50 rounded-full flex items-center justify-center '>
         <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center">
          <div className="w-16 h-16 p-3 bg-pink-600 rounded-full flex justify-center items-center">
            <FaPlay className="w-8 h-8 text-white " />
          </div>
        </div>
       </div>
       </div>
      </div>

      {/* VIDEO MODAL */}
      {showVideo && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50">
          <div className="relative w-[90%] max-w-3xl">

            {/* Close button */}
            <button
              className="absolute -top-10 right-0 text-white text-3xl"
              onClick={() => setShowVideo(false)}
            >
              ✕
            </button>

            {/* YouTube iframe */}
            <iframe
              width="100%"
              height="400"
              src="https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1"
              title="YouTube video"
              allow="autoplay; encrypted-media"
              className="rounded-lg"
            ></iframe>

          </div>
        </div>
      )}

    </div>
  )
}

export default CalltoAction
