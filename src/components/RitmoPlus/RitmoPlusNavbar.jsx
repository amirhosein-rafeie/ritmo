import LandingLayout from "../layout/LandingLayout";
import Navbar from "../Navbar";

export default function RitmoPlusNavbar() {
  return (
    <LandingLayout>
      <Navbar />
      <div
        dir="rtl"
        className="flex flex-col items-center justify-center h-screen text-center text-white bg-gradient-to-r from-[#181D67] to-[#B51951]"
      >
        <div className="relative mb-3 translate-x-[415px] text-xl">
          <span
            className=" font-vazir relative font-bold 
            
            before:content-[''] before:absolute before:right-full before:top-1/2 before:-translate-y-1/2 before:w-[800px] before:h-[1px] before:bg-white before:mr-7
            after:content-[''] after:absolute after:right-full after:top-1/2 after:-translate-y-1/2 after:w-2 after:h-2 after:bg-white after:rounded-full after:mr-[20px]"
          >
            فقط با پرداخت ۴۰ هزار تومان در ماه
          </span>
        </div>

        <h1 className="font-vazir font-extrabold text-[64px] md:text-[80px] drop-shadow-lg mb-3">
          ریتم زندگی‌ات را به سطح جدیدی ببر
        </h1>

        <div className="relative mt-2 -translate-x-[390px] text-xl font-">
          <span
            className=" font-vazir relative
            before:content-[''] before:absolute before:left-full before:top-1/2 before:-translate-y-1/2 before:w-[750px] before:h-[1px] before:bg-white before:ml-7
            after:content-[''] after:absolute after:left-full after:top-1/2 after:-translate-y-1/2 after:w-2 after:h-2 after:bg-white after:rounded-full after:ml-5"
          >
            دسترسی به بهترین امکانات فقط با یک کلیک
          </span>
        </div>
      </div>
    </LandingLayout>
  );
}
