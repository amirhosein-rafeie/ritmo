import React from "react";
import { Link } from "react-router-dom";
import Container from "../../assets/Container.png";
import Window from "../../assets/Window.png";
import Apple from "../../assets/Apple.png";
function Main() {
  return (
    <>
      <div className="relative bg-[#0D0D0E] flex flex-col items-center justify-center py-12">
        <img
          src={Container}
          alt="main"
          className="h-[480px] mb-8 object-contain"
        />

        <div className="flex space-x-4 mb-6">
          <button className="bg-white text-black px-6 py-3 rounded-lg flex items-center space-x-2 hover:bg-gray-200 transition cursor-pointer">
            <img src={Apple} alt="apple" className="w-5 h-5" />
            <span>دانلود نسخه مک</span>
          </button>

          <button className="bg-white text-black px-6 py-3 rounded-lg flex items-center space-x-2 hover:bg-gray-200 transition cursor-pointer">
            <img src={Window} alt="window" className="w-5 h-5" />
            <span>دانلود نسخه ویندوز</span>
          </button>
        </div>

        <div className="flex flex-col items-center cursor-pointer ">
          <button className="text-white text-sm hover:text-gray-300 transition mb-2 cursor-pointer ">
            دانلود نسخه موبایل
          </button>
          <div className="w-24 border-t border-gray-600"></div>
        </div>
      </div>
    </>
  );
}

export default Main;
