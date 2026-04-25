import React from 'react'
import img from "../../assets/Icon (8).png"
import { useTranslation } from 'react-i18next';

import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules';
import 'swiper/css';

export default function Testimonials() {
  const { t } = useTranslation();

  const testimonials = t("testimonials", { returnObjects: true });

  return (
    <Swiper
      modules={[Autoplay]}
      spaceBetween={30}
      loop={true}
      autoplay={{
        delay: 1200,
        disableOnInteraction: false,
      }}
      breakpoints={{
        0: { slidesPerView: 1 },
        640: { slidesPerView: 2 },
        1024: { slidesPerView: 3 },
      }}
    >
      {testimonials.map((item, index) => (
        <SwiperSlide key={index}>
          <div className='w-[404px] m-auto text-center'>
            <img className='m-auto' src={img} alt="testimonial" />
            <h3 className='mt-4 font-bold'>{item.title}</h3>
            <p className='mt-2 mb-5'>{item.desc}</p>
          </div>
        </SwiperSlide>
      ))}
    </Swiper>
  );
}
