import { Box } from "@mui/material";
import WhyRitmo from "../components/home/WhyRitmo";
import StatsSection from "../components/home/StatsSection";
import Footer from "../components/home/Footer";
import HomeNavbar from "../components/Home/HomeNavbar";
import Main from "../components/Home/Main";

const Home = () => {
  return (
    <Box>
      <HomeNavbar />
      <WhyRitmo />
      <StatsSection />
      <Main />
      <Footer />
    </Box>
  );
};

export default Home;
