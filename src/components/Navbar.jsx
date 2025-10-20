import React, { useState } from "react";
import { Link } from "react-router-dom";
import navvid from "../assets/vidnav.mp4";

import SymbolFrame from "../assets/Symbol Frame.png";
function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <div
      dir="rtl"
      className="flex justify-center items-center min-h-screen bg-gray-900"
    >
      <div className="relative w-[1440px] h-[708px] overflow-hidden text-white rounded-2xl shadow-lg">
        <video
          className="absolute inset-0 w-full h-full object-cover"
          src={navvid}
          autoPlay
          loop
          muted
        ></video>

        <div className="absolute inset-0 bg-gradient-to-r from-blue-800/70 via-purple-800/60 to-pink-600/70"></div>

        <nav className="absolute top-0 right-0 left-0 z-20 flex items-center justify-between px-12 py-4 text-white">
          <div className="flex items-center gap-3 ">
            <span className="font-bold text-lg text-white  w-[66px] h-[48]">
              RITMO
            </span>
            <img
              src={SymbolFrame}
              alt="Ritmo Logo"
              className="object-contain  w-[66px] h-[48]"
            />
          </div>

          <ul className="flex gap-10 text-sm font-medium">
            <li className="hover:text-pink-400 cursor-pointer">خانه</li>
            <li className="hover:text-pink-400 cursor-pointer">پریمیوم</li>
            <li className="hover:text-pink-400 cursor-pointer">
              سوالات متداول
            </li>
          </ul>

          <button className="bg-black/60 hover:bg-black/80 px-4 py-2 rounded-lg text-sm cursor-pointer">
            ورود / ثبت نام
          </button>
        </nav>

        <div className="relative z-10 flex flex-col items-center justify-center h-full text-center">
          <h1 className="text-5xl font-extrabold mb-6 drop-shadow-lg">
            جهانی از موسیقی و پادکست
          </h1>

          <div className="flex justify-center gap-4">
            <button className="bg-pink-600 hover:bg-pink-700 px-6 py-2 rounded-xl text-white">
              دانلود
            </button>
            <button className="bg-black/60 hover:bg-black/80 px-6 py-2 rounded-xl">
              امکانات
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Navbar;
