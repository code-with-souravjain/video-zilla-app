import React from 'react'
import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/free-mode';
import 'swiper/css/pagination';

// import required modules
import { FreeMode, Pagination } from 'swiper/modules';

const MySlider = ({items}) => {
  return (
    <div>
      <Swiper
        slidesPerView={3}
        spaceBetween={30}
        freeMode={true}
        pagination={{
          clickable: true,
        }}

        breakpoints={{
          640: { slidesPerView: 1 },
          768: { slidesPerView: 2 },
          1024: { slidesPerView: 3 },
        }}
        loop={true}
    
        modules={[FreeMode, Pagination]}
        className="mySwiper"
      >
         {
           items.map((elem)=>{
             return <SwiperSlide className="mb-12 " key={elem.id}>
               <img src={elem.img} className="rounded-2xl w-full h-[550px]" />
             </SwiperSlide>
           })
         }
      </Swiper>
    </div>
  )
}

export default MySlider
