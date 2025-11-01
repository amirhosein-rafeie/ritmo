import WhyRitmo from "../components/home/WhyRitmo";
import StatsSection from "../components/home/StatsSection";
import Footer from "../components/Footer/Footer";
import HomeNavbar from "../components/home/HomeNavbar";
import Downpart from "../components/home/Downpart";

const Home = () => {
  return (
    <>
      <HomeNavbar />
      <WhyRitmo />
      <StatsSection />
      <Downpart />
      <Footer />
    </>
  );
};

export default Home;
