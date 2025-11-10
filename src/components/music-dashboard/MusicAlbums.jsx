import React, { useRef, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import ArrowBackIosNewIcon from "@mui/icons-material/ArrowBackIosNew";
import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";

import "swiper/css";
import "swiper/css/navigation";

import AlAli from "../../image/Albums_Ali.jpg";
import AlErf from "../../image/Albums_Erf.jpg";
import AlMoh from "../../image/Albums_Moh.jpg";
import AlRez from "../../image/Albums_Rez.jpg";
import AlSha from "../../image/Albums_Sha.jpg";
import AlSin from "../../image/Albums_Sin.jpg";

function MusicAlbums() {
  const swiperRef = useRef(null);

  const singers = [
    { src: AlSin, Music: " یلدا", name: " سینا شعبانخانی" },
    { src: AlSha, Music: "خداحافظ ", name: "شهاب مظفری" },
    { src: AlRez, Music: "رویایی", name: " رضایا" },
    { src: AlMoh, Music: "تو خوبی", name: " محسن یگانه" },
    { src: AlErf, Music: "راه", name: "عرفان طهماسبی " },
    { src: AlAli, Music: "هوار هوار ", name: "علیرضا طلیسچی " },
  ];

  return (
    <div className="relative w-full mx-auto py-10 px-[50px] pr-[270px]">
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
          <p className="text-[18px] pt-[15px] pl-[20px] text-[#a19d9db1] cursor-pointer hover:text-[#acacacd7]">
            مشاهده همه
          </p>
        </div>
      </div>

      <Swiper
        slidesPerView={5}
        spaceBetween={10}
        loop
        grabCursor={false}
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
                className="w-52 h-52 rounded-[10px] object-cover shadow-lg"
              />
              <h1 className="mt-4 text-lg md:text-xl font-semibold text-white text-center">
                {item.Music}
              </h1>
              <h1 className="text-[15px] font-semibold text-[#a19d9db1] mt-3">
                {item.name}
              </h1>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}

export default MusicAlbums;
