import LandingLayout from "../layout/LandingLayout";
import Navbar from "../Navbar";
import { useNavigate } from "react-router-dom";

function HomeNavbar() {
  const navigate = useNavigate();

  const handleMusicDashboardClick = () => {
    navigate("/music-dashboard");
  };

  return (
    <LandingLayout>
      <Navbar />

      <div className="relative z-10 flex flex-col items-center justify-center h-full text-center">
        <h1 className=" font-vazir  drop-shadow-lg font-bold text-[70px] mb-5 ">
          جهانی از موسیقی و پادکست
        </h1>

        <div className="flex justify-center gap-4 ">
          <button 
            onClick={handleMusicDashboardClick}
            className="w-[135px] h-[48px] rounded-[8px] text-white cursor-pointer bg-three-color "
          >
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

export default HomeNavbar;
