import { Box, Typography } from "@mui/material";
import RitmoPlusCards from "../components/ritmo-plus/RitmoPlusCards";
import Footer from "../components/home/Footer";
import RitmoPlusNavbar from "../components/ritmo-plus/RitmoPlusNavbar";
import FAQ from "../components/ritmo-plus/FAQ";

const RitmoPlus = () => {
  return (
    <>
      <RitmoPlusNavbar />
      <Box
        sx={{
          width: "100%",
          minHeight: "100vh",
          bgcolor: "#0a0a0a",
          color: "#fff",
          display: "flex",
          flexDirection: "column",
        }}
      >
        <Box
          sx={{
            width: "100%",
            maxWidth: "1200px",
            mx: "auto",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "60px",
            py: "80px",
            flex: 1,
          }}
        >
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: "24px",
              textAlign: "center",
            }}
          >
            <Typography
              sx={{
                fontFamily: "vazirmtn",
                fontWeight: 700,
                fontSize: "32px",
                lineHeight: "150%",
                textAlign: "right",
                color: "#fff",
              }}
            >
              پلن های اشتراک
            </Typography>
          </Box>

          <RitmoPlusCards />
        </Box>
        <FAQ />
        <Footer />
      </Box>
    </>
  );
};

export default RitmoPlus;
