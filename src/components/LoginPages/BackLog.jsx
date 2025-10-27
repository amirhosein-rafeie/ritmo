import React from "react";
import Logo from "../../assets/Logo.png";
import LoginForm from "./LoginForm";
function BackLog() {
  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#050509] text-white font-sans">
      {/* --- پس‌زمینه تیره پایه --- */}
      <div className="absolute inset-0 bg-[#050509]" />

      {/* --- گرادیانت بالا سمت راست (صورتی روشن‌تر) --- */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,120,200,0.15)_0%,transparent_70%)]" />

      {/* --- گرادیانت پایین سمت چپ (آبی نئونی نرم‌تر) --- */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(67,83,255,0.18)_0%,transparent_75%)]" />

      {/* --- لوگوی بزرگ در مرکز --- */}
      <div className="absolute inset-0 flex items-center justify-center">
        <img
          src={Logo}
          alt="Background Logo"
          className="w-[90%] max-w-[900px] object-contain   select-none"
        />
      </div>

      {/* --- محل قرارگیری فرم لاگین --- */}
      <div className="relative z-10 flex items-center justify-center w-full">
        <LoginForm />
      </div>
    </div>
  );
}

export default BackLog;
