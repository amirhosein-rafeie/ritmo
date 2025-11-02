import { Box, Typography } from "@mui/material";
import {
  Home,
  GridView,
  Person,
  MusicNote,
  PlaylistPlay,
  VideoLibrary,
  KeyboardArrowDown,
} from "@mui/icons-material";

const Sidebar = ({ isOpen, onToggle, activeItem, onActiveItemChange }) => {
  const navigationItems = [
    { title: "خانه", icon: <Home />, isActive: true },
    { title: "دسته‌بندی", icon: <GridView />, isActive: false },
    { title: "آرتیست‌ها", icon: <Person />, isActive: false },
    { title: "آلبوم‌ها", icon: <MusicNote />, isActive: false },
    { title: "پلی لیست", icon: <PlaylistPlay />, isActive: false },
    { title: "موزیک ویدیو ها", icon: <VideoLibrary />, isActive: false },
  ];

  const handleItemClick = (title) => {
    if (onActiveItemChange) onActiveItemChange(title);
  };

  return (
    <Box
      sx={{
        width: isOpen ? "240px" : "88px",
        height: "100vh",
        bgcolor: "#101113",
        display: "flex",
        flexDirection: "column",
        position: "sticky",
        top: 0,
        pt: "16px",
        pb: "16px",
        gap: "32px",
        opacity: 1,
        overflowY: "auto",
        overflowX: "hidden",
        transition: "width 0.3s ease, padding 0.3s ease",
      }}
    >
      <Box
        sx={{
          width: isOpen ? "240px" : "88px",
          height: "68px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          px: isOpen ? "16px" : "0px",
          transition: "all 0.3s ease",
        }}
      >
        <Box
          sx={{
            mr: "10px",
            height: "100%",
            display: "flex",
            alignItems: "center",
            justifyContent: isOpen ? "flex-start" : "center",
            opacity: 1,
            transition: "all 0.3s ease",
            flex: 1,
          }}
        >
          {isOpen ? (
            <img
              src="/Logosidebar.png"
              alt="Ritmo Logo"
              style={{
                width: "180px",
                height: "100%",
                objectFit: "contain",
              }}
            />
          ) : (
            <img
              src="/logo-closed.png"
              alt="Ritmo Logo"
              style={{
                width: "auto",
                height: "100%",
                objectFit: "contain",
              }}
            />
          )}
        </Box>

        <Box
          onClick={onToggle}
          sx={{
            position: "relative",
            left: isOpen ? "-15px" : "0px",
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
            transition: "left 0.3s ease, opacity 0.3s ease",
            "&:hover": { opacity: 0.5 },
          }}
        >
          <Typography
            sx={{
              mr: "3px",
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
      </Box>

      <Box
        sx={{
          width: isOpen ? "240px" : "88px",
          display: "flex",
          flexDirection: "column",
          gap: isOpen ? "24px" : "8px",
          px: "0px",
          transition: "all 0.3s ease",
        }}
      >
        {navigationItems.map((item, index) => (
          <Box
            key={index}
            onClick={() => handleItemClick(item.title)}
            sx={{
              width: "100%",
              height: "56px",
              minWidth: isOpen ? "180px" : "auto",
              pr: isOpen ? "23px" : "24px",
              pl: isOpen ? "23px" : "24px",
              borderRadius: isOpen ? "2px" : "4px",
              display: "flex",
              alignItems: "center",
              justifyContent: isOpen ? "flex-start" : "center",
              gap: isOpen ? "12px" : "0px",
              cursor: "pointer",
              transition: "all 0.2s ease",
              borderRight:
                isOpen && activeItem === item.title
                  ? "4px solid #ED265D"
                  : "none",
              background:
                isOpen && activeItem === item.title
                  ? "linear-gradient(90deg, rgba(33, 35, 40, 0) 45%, rgba(237, 38, 93, 0.35) 100%)"
                  : !isOpen && activeItem === item.title
                  ? "rgba(237, 38, 93, 0.1)"
                  : "transparent",
              "&:hover": { bgcolor: "rgba(237, 38, 93, 0.05)" },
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
                overflow: "hidden",
                whiteSpace: "nowrap",
                maxWidth: isOpen ? 200 : 0,
                opacity: isOpen ? 1 : 0,
                transition: `
      max-width 0.3s cubic-bezier(0.4, 0, 0.2, 1),
      opacity 0.2s ease
    `,
              }}
            >
              {item.title}
            </Typography>
          </Box>
        ))}
      </Box>

      {isOpen && (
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
            opacity: 1,
            "&:hover": { bgcolor: "rgba(237, 38, 93, 0.05)" },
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
      )}
    </Box>
  );
};

export default Sidebar;
