import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";

export default function TodoSlider({ images }) {
  if (!images?.length) return null;

  return (
    <Swiper modules={[Autoplay]} autoplay={{ delay: 2000 }} loop>
      {images.map((img) => (
        <SwiperSlide key={img.id}>
          <img
            src={`http://37.27.29.18:8001/images/${img.imageName}`}
            alt=""
            style={{
              width: "100%",
              height: "160px",
              objectFit: "cover",
              borderTopLeftRadius: "16px",
              borderTopRightRadius: "16px",
            }}
          />
        </SwiperSlide>
      ))}
    </Swiper>
  );
}
