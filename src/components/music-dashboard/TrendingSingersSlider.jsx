import React, { useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import ArrowBackIosNewIcon from "@mui/icons-material/ArrowBackIosNew";
import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";

import "swiper/css";
import "swiper/css/navigation";

import Dariush from "../../image/Dariush.jpg";
import Ebi from "../../image/Ebi.jpg";
import Moein from "../../image/Moein.jpg";
import Shadmehr from "../../image/Shadmehr.jpg";
import Siyavash from "../../image/Siyavash.jpg";
import Gogosh from "../../image/Gogosh.png";

function TrendingSingersSlider() {
  const swiperRef = useRef(null);

  const singers = [
    { src: Dariush, name: "داریوش" },
    { src: Ebi, name: "ابی" },
    { src: Gogosh, name: "گوگوش" },
    { src: Shadmehr, name: "شادمهر" },
    { src: Siyavash, name: "سیاوش قمیشی" },
    { src: Moein, name: "معین" },
  ];

  return (
    <div className="relative w-full mx-auto py-10 px-[50px] pr-[270px]">
      {/* عنوان و دکمه‌ها */}
      <div className="flex justify-between items-center mb-6 text-2xl">
        <p className="text-white font-semibold">خواننده های ترند</p>
        <div className="flex gap-4">
          <button
            onClick={() => swiperRef.current?.slidePrev()}
            className="text-white p-2 rotate-180 cursor-pointer"
          >
            <ArrowBackIosNewIcon />
          </button>
          <button
            onClick={() => swiperRef.current?.slideNext()}
            className="text-white p-2 rotate-180 cursor-pointer"
          >
            <ArrowForwardIosIcon />
          </button>
        </div>
      </div>

      <Swiper
        slidesPerView={5}
        spaceBetween={10}
        loop
        grabCursor={true}
        speed={700}
        centeredSlides={false}
        slidesPerGroup={1}
        navigation={false}
        modules={[Navigation]}
        onBeforeInit={(swiper) => {
          swiperRef.current = swiper;
        }}
        className="w-full"
      >
        {singers.map((item, index) => (
          <SwiperSlide key={index}>
            <div className="flex flex-col items-center justify-center">
              <img
                src={item.src}
                alt={item.name}
                className="w-52 h-52 rounded-full object-cover shadow-lg"
              />
              <h1 className="mt-4 text-lg md:text-xl font-semibold text-white text-center">
                {item.name}
              </h1>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}

export default TrendingSingersSlider;
