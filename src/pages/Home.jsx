import { Box } from "@mui/material";
import WhyRitmo from "../components/home/WhyRitmo";
import StatsSection from "../components/home/StatsSection";
import Footer from "../components/Footer/Footer";
import HomeNavbar from "../components/home/HomeNavbar";
import Downpart from "../components/home/Downpart";

const Home = () => {
  return (
    <Box>
      <HomeNavbar />
      <WhyRitmo />
      <StatsSection />
      <Downpart />
      <Footer />
    </Box>
  );
};

export default Home;
