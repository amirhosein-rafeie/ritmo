import React from "react";
import Logo from "../../image/Logo.png";
import Back_vid from "../../image/Back_vid.mp4";
import Front_vid from "../../image/Front_vid.jpg";
import Trend_Playlist from "../../image/Trend_Playlist.jpg";

const ShowcaseSection = () => {
  return (
    <div className="w-[50%] bg-[#0a0a0a] flex justify-center py-10 px-10 pr-[870px]">
      <div className="flex flex-row items-stretch gap-[40px]">
        <div className="relative w-[700px] h-[450px] rounded-3xl overflow-hidden shadow-xl">
          <video
            src={Back_vid}
            autoPlay
            loop
            muted
            playsInline
            className="absolute inset-0 w-full h-full object-cover opacity-25"
          />
          <img
            src={Front_vid}
            alt="Front Visual"
            className="absolute inset-0 w-full h-full object-cover mix-blend-screen opacity-90"
          />

          <div className="absolute inset-0 flex flex-col items-center justify-center text-center z-10">
            <h2 className="text-5xl font-extrabold mb-20 mt-40 drop-shadow-[0_4px_10px_rgba(0,0,0,0.6)]">
              ریتمو پلاس
            </h2>
            <p className="text-3xl text-gray-200 mt-20">
              موسیقی بی‌پایان در دستان شماست
            </p>
          </div>
        </div>

        <div className="relative w-[450px] h-[450px] rounded-3xl overflow-hidden bg-linear-to-bl from-[#d00b367c] via-[#000000] to-[#d00b367c] flex flex-col items-center justify-center p-5 shadow-xl">
          <img
            src={Logo}
            alt="Logo Background"
            className="absolute inset-0 w-full h-full object-contain opacity-80"
          />
          <div className="relative z-10 flex flex-col items-center text-center">
            <h2 className="text-2xl font-bold mb-3">پلی‌لیست ترند</h2>
            <div className="rounded-xl overflow-hidden w-[250px] h-[250px] mb-3 shadow-[0_0_20px_rgba(255,0,90,0.4)]">
              <img
                src={Trend_Playlist}
                alt="Playlist"
                className="w-full h-full object-cover"
              />
            </div>
            <p className="text-base font-semibold">پارتی</p>
            <p className="text-xs text-gray-300 mt-1">
              ۱۸ آهنگ . ۱ ساعت و ۲۰ دقیقه
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ShowcaseSection;
