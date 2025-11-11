import { Box, Typography } from "@mui/material";
import { useState } from "react";
import Sidebar from "../components/music-dashboard/Sidebar";
import Navbar from "../components/music-dashboard/Navbar";
import MusicTrendSlider from "../components/music-dashboard/MusicTrendSlider";
import MusicSliderAlbum from "../components/music-dashboard/MusicPlayListslider";
import CategorySlider from "../components/music-dashboard/CategorySlider";
import CategorySection from "../components/music-dashboard/categorie/CategorySection";
import MusicPageFooter from "../components/music-dashboard/MusicPageFooter";
import PlaylistsPage from "../components/music-dashboard/PlaylistsPage";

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
          {activeItem === "خانه" && (
            <>
              <MusicTrendSlider />
              <MusicSliderAlbum />
              <CategorySlider />
            </>
          )}
          {activeItem === "دسته‌بندی" && <CategorySection />}
          {activeItem === "پلی لیست" && <PlaylistsPage />}
        </Box>
        <MusicPageFooter />
      </Box>
    </Box>
  );
};

export default MusicDashboard;
