import navvid from "../../assets/vidnav.mp4";

export default function LandingLayout({ children }) {
  return (
    <div
      dir="rtl"
      className=" flex justify-center items-center min-h-screen bg-gray-900"
    >
      <div className="relative w-full h-[708px] overflow-hidden text-white  shadow-lg">
        <video
          className="absolute inset-0 w-full h-full object-cover"
          src={navvid}
          autoPlay
          loop
          muted
        ></video>

        <div className="absolute inset-0 bg-linear-to-r from-blue-800/70 via-purple-800/60 to-pink-600/70"></div>

        {children}
      </div>
    </div>
  );
}
