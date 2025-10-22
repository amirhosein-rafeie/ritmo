import LandingLayout from "../layout/LandingLayout";
import Navbar from "../Navbar";

export default function RitmoPlusNavbar() {
  return (
    <LandingLayout>
      <Navbar />

      <div className="relative z-10 flex flex-col items-center justify-center h-full text-center">
        <h1 className=" font-vazir  drop-shadow-lg font-bold text-[70px] mb-5 ">
          ریتم زندگی‌ات را به سطح جدیدی ببر{" "}
        </h1>

        <div className="flex justify-center gap-4 ">
          <button className="w-[135px] h-[48px] rounded-[8px] text-white cursor-pointer bg-three-color ">
            داشبورد اهنگ
          </button>
          <button className="bg-black/60 hover:bg-black/80 w-[135px] h-[48px] rounded-[8px] ">
            امکانات
          </button>
        </div>
      </div>
    </LandingLayout>
  );
}
