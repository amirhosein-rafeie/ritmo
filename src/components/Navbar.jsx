import { Link } from "react-router-dom";
import Symbol from "../assets/SymbolFrame.png";

function Navbar() {
  return (
    <nav className="absolute top-0 right-0 left-0 z-20 flex items-center justify-between px-12 py-4 text-white">
      <div className="flex items-center gap-3 ">
        <span className="font-bold text-lg text-white  w-[66px] h-[48]">
          RITMO
        </span>
        <img
          src={Symbol}
          alt="Ritmo Logo"
          className="object-contain  w-[66px] h-[48]"
        />
      </div>

      <ul className="flex gap-10  font-vazir    ">
        <li>
          <Link className="hover:text-pink-400 cursor-pointer" to="/">
            خانه
          </Link>
        </li>
        <li>
          <Link className="hover:text-pink-400 cursor-pointer" to="/ritmo-plus">
            پریمیوم
          </Link>
        </li>
        <li className="hover:text-pink-400 cursor-pointer">سوالات متداول</li>
      </ul>

      <Link to="/Loginpage">
        <button className="bg-black/60 hover:bg-black/80  rounded-lg  h-[48px] w-[159px] cursor-pointer">
          ورود / ثبت نام
        </button>
      </Link>
    </nav>
  );
}

export default Navbar;
