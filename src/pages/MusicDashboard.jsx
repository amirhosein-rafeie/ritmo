import { Box, Typography } from "@mui/material";
import { useState } from "react";
import Sidebar from "../components/music-dashboard/Sidebar";
import Navbar from "../components/music-dashboard/Navbar";
import MusicTrendSlider from "../components/music-dashboard/MusicTrendSlider";
import ShowcaseSection from "../components/music-dashboard/ShowcaseSection.jsx";
import TrendingSingersSlider from "../components/music-dashboard/TrendingSingersSlider.jsx";
import MusicVid from "../components/music-dashboard/MusicVid.jsx";
import MusicAlbums from "../components/music-dashboard/MusicAlbums.jsx";

const MusicDashboard = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  const handleSidebarToggle = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  return (
    <>
      <Box
        sx={{
          width: "100%",
          minHeight: "100vh",
          bgcolor: "#0a0a0a",
          color: "#fff",
          display: "flex",
          flexDirection: "row",
        }}
      >
        <Sidebar isOpen={isSidebarOpen} onToggle={handleSidebarToggle} />

        {!isSidebarOpen && (
          <Box
            onClick={handleSidebarToggle}
            sx={{
              position: "fixed",
              right: "0px",
              top: "50%",
              transform: "translateY(-50%)",
              width: "12px",
              height: "40px",
              pt: "13px",
              pb: "13px",
              bgcolor: "#ED265D",
              borderTopLeftRadius: "4px",
              borderBottomLeftRadius: "4px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              cursor: "pointer",
              transition: "all 0.3s ease",
              zIndex: 1000,
              "&:hover": {
                opacity: 0.5,
              },
            }}
          >
            <Typography
              sx={{
                ml: "3px",
                color: "#fff",
                fontSize: "12px",
                fontWeight: 600,
                transform: "rotate(90deg)",
                transition: "transform 0.3s ease",
              }}
            >
              ✦︎
            </Typography>
          </Box>
        )}

        <Box
          sx={{
            flex: 1,
            bgcolor: "#0a0a0a",
            minHeight: "100vh",
            display: "flex",
            flexDirection: "column",
          }}
        >
          <Navbar />
          <Box
            sx={{
              flex: 1,
              bgcolor: "#0a0a0a",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              padding: "40px 32px",
              gap: "40px",
            }}
          >
            <MusicTrendSlider />
          </Box>
        </Box>
      </Box>
      <ShowcaseSection />
      <TrendingSingersSlider />
      <MusicVid />
      <MusicAlbums />
    </>
  );
};

export default MusicDashboard;
