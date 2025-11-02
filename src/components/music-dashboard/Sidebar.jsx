import { Box, Typography, IconButton } from "@mui/material";
import { useState } from "react";
import {
  Home,
  GridView,
  Person,
  MusicNote,
  PlaylistPlay,
  VideoLibrary,
  KeyboardArrowDown,
  ChevronLeft,
  ChevronRight,
} from "@mui/icons-material";

const Sidebar = ({ isOpen, onToggle, activeItem, onActiveItemChange }) => {
  const navigationItems = [
    {
      title: "خانه",
      icon: <Home />,
      isActive: true,
    },
    {
      title: "دسته‌بندی",
      icon: <GridView />,
      isActive: false,
    },
    {
      title: "آرتیست‌ها",
      icon: <Person />,
      isActive: false,
    },
    {
      title: "آلبوم‌ها",
      icon: <MusicNote />,
      isActive: false,
    },
    {
      title: "پلی لیست",
      icon: <PlaylistPlay />,
      isActive: false,
    },
    {
      title: "موزیک ویدیو ها",
      icon: <VideoLibrary />,
      isActive: false,
    },
  ];

  const handleItemClick = (title) => {
    if (onActiveItemChange) {
      onActiveItemChange(title);
    }
  };

  return (
    <Box
      sx={{
        width: isOpen ? "240px" : "0px",
        height: "100vh",
        bgcolor: "#101113",
        display: "flex",
        flexDirection: "column",
        position: "sticky",
        top: 0,
        pt: "16px",
        pb: "16px",
        gap: "32px",
        opacity: isOpen ? 1 : 0,
        overflow: "hidden",
        transition: "all 0.3s ease",
      }}
    >
      <Box
        sx={{
          width: "255px",
          height: "68px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          px: "16px",
        }}
      >
        <Box
          sx={{
            mr: "15px",
            width: "180px",
            height: "68px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            opacity: isOpen ? 1 : 0,
            transition: "opacity 0.3s ease",
          }}
        >
          <img
            src="/Logosidebar.png"
            alt="Ritmo Logo"
            style={{
              width: "100%",
              height: "100%",
              objectFit: "contain",
            }}
          />
        </Box>

        <Box
          onClick={onToggle}
          sx={{
            width: "12px",
            height: "40px",
            pt: "13px",
            pb: "13px",
            bgcolor: "#ED265D",
            borderTopRightRadius: "4px",
            borderBottomRightRadius: "4px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            cursor: "pointer",
            transition: "all 0.3s ease",
            "&:hover": {
              opacity: 0.5,
            },
          }}
        >
          <Typography
            sx={{
              mr: "3px",
              color: "#fff",
              fontSize: "12px",
              fontWeight: 600,
              transform: isOpen ? "rotate(90deg)" : "rotate(-90deg)",
              transition: "transform 0.3s ease",
            }}
          >
            ✦︎
          </Typography>
        </Box>
      </Box>

      <Box
        sx={{
          width: "240px",
          display: "flex",
          flexDirection: "column",
          gap: "24px",
          px: "0px",
          opacity: isOpen ? 1 : 0,
          transition: "opacity 0.3s ease",
        }}
      >
        {navigationItems.map((item, index) => (
          <Box
            key={index}
            onClick={() => handleItemClick(item.title)}
            sx={{
              width: "240px",
              height: "56px",
              minWidth: "180px",
              pr: "23px",
              pl: "23px",
              borderRadius: "2px",
              display: "flex",
              alignItems: "center",
              gap: "12px",
              cursor: "pointer",
              transition: "all 0.2s ease",
              borderRight:
                activeItem === item.title ? "4px solid #ED265D" : "none",
              background:
                activeItem === item.title
                  ? "linear-gradient(90deg, rgba(33, 35, 40, 0) 45%, rgba(237, 38, 93, 0.35) 100%)"
                  : "transparent",
              "&:hover": {
                bgcolor: "rgba(237, 38, 93, 0.05)",
              },
            }}
          >
            <Box
              sx={{
                width: "24px",
                height: "24px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: activeItem === item.title ? "#ED265D" : "#C7CBD8",
              }}
            >
              {item.icon}
            </Box>

            <Typography
              sx={{
                fontFamily: "Vazirmatn",
                fontWeight: activeItem === item.title ? 600 : 400,
                fontSize: "16px",
                lineHeight: "150%",
                textAlign: "right",
                flex: 1,
              }}
            >
              {item.title}
            </Typography>
          </Box>
        ))}
      </Box>

      <Box
        sx={{
          width: "240px",
          height: "48px",
          minWidth: "180px",
          pr: "24px",
          pl: "24px",
          borderRadius: "2px",
          display: "flex",
          alignItems: "center",
          gap: "12px",
          cursor: "pointer",
          transition: "all 0.3s ease",
          opacity: isOpen ? 1 : 0,
          "&:hover": {
            bgcolor: "rgba(237, 38, 93, 0.05)",
          },
        }}
      >
        <Box
          sx={{
            width: "20px",
            height: "20px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "#C7CBD8",
          }}
        >
          <MusicNote sx={{ fontSize: "20px" }} />
        </Box>

        <Typography
          sx={{
            fontFamily: "Vazirmatn",
            fontWeight: 500,
            fontSize: "16px",
            lineHeight: "150%",
            color: "#C7CBD8",
            textAlign: "right",
            flex: 1,
          }}
        >
          موزیک های شما
        </Typography>

        <Box
          sx={{
            width: "20px",
            height: "20px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "#C7CBD8",
          }}
        >
          <KeyboardArrowDown sx={{ fontSize: "20px" }} />
        </Box>
      </Box>
    </Box>
  );
};

export default Sidebar;
