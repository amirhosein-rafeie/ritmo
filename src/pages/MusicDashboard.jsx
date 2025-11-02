import { Box, Typography } from "@mui/material";
import { useState } from "react";
import Sidebar from "../components/music-dashboard/Sidebar";
import Navbar from "../components/music-dashboard/Navbar";
import MusicTrendSlider from "../components/music-dashboard/MusicTrendSlider";
import CategorySection from "../components/music-dashboard/categorie/CategorySection";

const MusicDashboard = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [activeItem, setActiveItem] = useState("خانه");

  const handleSidebarToggle = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  const handleActiveItemChange = (item) => {
    setActiveItem(item);
  };

  return (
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
      <Sidebar
        isOpen={isSidebarOpen}
        onToggle={handleSidebarToggle}
        activeItem={activeItem}
        onActiveItemChange={handleActiveItemChange}
      />
      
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
          {activeItem === "خانه" && <MusicTrendSlider />}
          {activeItem === "دسته‌بندی" && <CategorySection />}
        </Box>
      </Box>
    </Box>
  );
};

export default MusicDashboard;
