import React, { useRef, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import ArrowBackIosNewIcon from "@mui/icons-material/ArrowBackIosNew";
import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";

import "swiper/css";
import "swiper/css/navigation";

import LibraryMusicOutlinedIcon from "@mui/icons-material/LibraryMusicOutlined";
import LibraryMusicIcon from "@mui/icons-material/LibraryMusic";
import FavoriteBorderRoundedIcon from "@mui/icons-material/FavoriteBorderRounded";
import FavoriteRoundedIcon from "@mui/icons-material/FavoriteRounded";

import VidArm from "../../image/Music_vid_Arm.jpg";
import VidMak from "../../image/Music_vid_Mak.jpg";
import VidSog from "../../image/Music_vid_Sog.jpg";

function MusicVid() {
  const swiperRef = useRef(null);

  const singers = [
    { src: VidArm, Music: "بنشین تماشایت کنم", name: "ارمان گرشاسبی" },
    { src: VidSog, Music: "عاشق شدم", name: "سوگند" },
    { src: VidMak, Music: "برمودا", name: "ماکان بند" },
  ];

  const [liked, setLiked] = useState(Array(singers.length).fill(false));
  const [saved, setSaved] = useState(Array(singers.length).fill(false));

  const toggleLike = (index) => {
    setLiked((prev) => {
      const updated = [...prev];
      updated[index] = !updated[index];
      return updated;
    });
  };

  const toggleSave = (index) => {
    setSaved((prev) => {
      const updated = [...prev];
      updated[index] = !updated[index];
      return updated;
    });
  };

  return (
    <div className="relative w-full mx-auto py-10 px-[50px] pr-[270px]">
      <div className="flex justify-between items-center mb-6 text-2xl">
        <p className="text-white font-semibold">موزیک ویدیو ها</p>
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
        slidesPerView={3}
        spaceBetween={20}
        loop
        grabCursor={true}
        speed={800}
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
            <div className="flex flex-col justify-center">
              <img
                src={item.src}
                alt={item.name}
                className="w-[400px] h-[230px] rounded-[10px] object-cover shadow-lg "
              />

              <div className="flex justify-between items-center mt-4">
                <div className="text-right">
                  <h1 className="text-[20px] font-semibold text-white">
                    {item.Music}
                  </h1>
                  <h1 className="text-[15px] font-semibold text-[#a19d9db1] mt-1">
                    {item.name}
                  </h1>
                </div>

                <div className="flex gap-4 items-center">
                  {liked[index] ? (
                    <FavoriteRoundedIcon
                      onClick={() => toggleLike(index)}
                      sx={{
                        fontSize: 25,
                        color: "#ff4d4d",
                        cursor: "pointer",
                        transition: "all 0.3s ease",
                        "&:hover": {
                          transform: "scale(1.2)",
                        },
                      }}
                    />
                  ) : (
                    <FavoriteBorderRoundedIcon
                      onClick={() => toggleLike(index)}
                      sx={{
                        fontSize: 25,
                        color: "#a19d9d",
                        cursor: "pointer",
                        transition: "all 0.3s ease",
                        "&:hover": {
                          color: "#ff4d4d",
                          transform: "scale(1.2)",
                        },
                      }}
                    />
                  )}
                  {saved[index] ? (
                    <LibraryMusicIcon
                      onClick={() => toggleSave(index)}
                      sx={{
                        fontSize: 25,
                        color: "#ffcc00",
                        cursor: "pointer",
                        transition: "all 0.3s ease",
                        "&:hover": {
                          transform: "scale(1.2)",
                        },
                      }}
                    />
                  ) : (
                    <LibraryMusicOutlinedIcon
                      onClick={() => toggleSave(index)}
                      sx={{
                        fontSize: 25,
                        color: "#a19d9d",
                        cursor: "pointer",
                        transition: "all 0.3s ease",
                        "&:hover": {
                          color: "#ffcc00",
                          transform: "scale(1.2)",
                        },
                      }}
                    />
                  )}
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}

export default MusicVid;
