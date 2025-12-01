import React from 'react'
import droneicon from "../assets/droneicon.svg" 
import smileyicon from "../assets/smileyicon.svg" 
import trophyicon from "../assets/trophyicon.svg" 
import videoicon from "../assets/videoicon.svg" 
import CountUp from 'react-countup';

const AboutCounter = () => {

  const aboutcounter = [
    { image: videoicon, heading: 45, suffix: "k+", para: "Drone Shoot" },
    { image: droneicon, heading: 2, suffix: "k+", para: "Video Shoot" },
    { image: smileyicon, heading: 30, suffix: "k+", para: "Happy Customers" },
    { image: trophyicon, heading: 300, suffix: "", para: "Award Winner" },
  ];

  return (
    <div className='w-full flex items-start py-3 justify-between flex-wrap'>
      {aboutcounter.map((elem, index) => (
        <div key={index} className='w-70 p-3 flex gap-5 mb-2'>
          
          <div className='px-4 border-2 rounded-2xl border-pink-800/30 bg-[#fef5f7] w-20 flex items-center'>
            <img src={elem.image} alt="" />
          </div>

          <div>
            <h2 className='text-5xl text-black font-extrabold'>
              <CountUp end={elem.heading} duration={2.5} />{elem.suffix}
            </h2>
            <p className='text-zinc-700 mt-2 font-semibold'>{elem.para}</p>
          </div>

        </div>
      ))}
    </div>
  );
};

export default AboutCounter;
