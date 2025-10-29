import { Box, Typography, Button } from "@mui/material";
import { useState } from "react";
import { trendingSlides as slides } from "../../data/trendingSlides";
import { useMusicPlayer } from "../../utils/hooks/useMusicPlayer";

const MusicTrendSlider = () => {
  const { playTrack } = useMusicPlayer();

  

  const totalSlides = slides.length;
  const slotPositions = [-460, -260, 0, 260, 460];
  const [activeIndex, setActiveIndex] = useState(2);

  const handleCardClick = (index) => {
   
    setActiveIndex(index);
  };

  const handlePlayClick = (e, index) => {
    e.stopPropagation();
    const track = slides[index];
    playTrack(track);
  };

  const getSlideStyle = (i) => {
    const diff = i - activeIndex;
    const adjustedDiff = ((diff + totalSlides) % totalSlides) - 2;

    const size =
      adjustedDiff === 0
        ? { width: 392, height: 492 }
        : Math.abs(adjustedDiff) === 1
        ? { width: 341, height: 428 }
        : { width: 290, height: 364 };

    const zIndex = 10 - Math.abs(adjustedDiff);
    const isCenter = adjustedDiff === 0;

    const left = `calc(50% + ${slotPositions[adjustedDiff + 2]}px - ${
      size.width / 2
    }px)`;
    const top = `calc(50% - ${size.height / 2}px + 20px)`;

    return { ...size, left, top, zIndex, isCenter };
  };

  return (
    <Box
      sx={{
        width: "1136px",
        height: "572px",
        position: "relative",
        margin: "0 auto",
        display: "flex",
        flexDirection: "column",
        justifyContent: "flex-start",
        alignItems: "center",
        direction: "rtl",
      }}
    >
      <Box
        sx={{
          width: "100%",
          height: "40px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          mb: "20px",
          ml: "70px",
        }}
      >
        <Typography
          sx={{
            fontFamily: "Vazirmatn",
            fontWeight: 700,
            fontSize: "20px",
            lineHeight: "150%",
            textAlign: "right",
          }}
        >
          آهنگ‌های ترند
        </Typography>

        <Button
          sx={{
            ml: "-70px",
            minWidth: "141px",
            height: "40px",
            px: "16px",
            fontFamily: "Vazirmatn",
            fontWeight: 500,
            fontSize: "16px",
            borderRadius: "8px",
            background: "transparent",
            color: "gray",
            "&:hover": { background: "rgba(255,255,255,0.1)" },
          }}
        >
          مشاهده‌ی همه
        </Button>
      </Box>

      <Box
        sx={{
          width: "100%",
          height: "492px",
          position: "relative",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        {slides.map((item, i) => {
          const { width, height, left, top, zIndex, isCenter } =
            getSlideStyle(i);

          return (
            <Box
              key={i}
              onClick={() => handleCardClick(i)}
              sx={{
                position: "absolute",
                left,
                top,
                width,
                height,
                borderRadius: "8px",
                overflow: "hidden",
                cursor: "pointer",
                zIndex,
                transition: "all 0.6s cubic-bezier(0.4, 0, 0.2, 1)",
                boxShadow: isCenter
                  ? "0px 12px 40px rgba(0,0,0,0.5)"
                  : "0px 6px 20px rgba(0,0,0,0.25)",
              }}
            >
              <img
                src={item.image}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                }}
              />

              <Box sx={{ position: "absolute", inset: 0 }}>
                <Box
                  sx={{
                    position: "absolute",
                    inset: 0,
                    background:
                      "linear-gradient(180deg, rgba(0,0,0,0) 50%, rgba(0,0,0,0.7) 80.67%, #000000 109.15%)",
                    opacity: isCenter ? 0 : 1,
                    transition: "opacity 0.6s ease",
                  }}
                />
                <Box
                  sx={{
                    position: "absolute",
                    inset: 0,
                    background:
                      "linear-gradient(180deg, rgba(0,0,0,0) 55.28%, rgba(0,0,0,0.8) 77.81%, rgba(0,0,0,0.9) 99.22%)",
                    opacity: isCenter ? 1 : 0,
                    transition: "opacity 0.6s ease",
                  }}
                />
              </Box>

              <Box
                sx={{
                  position: "absolute",
                  bottom: "20px",
                  left: "20px",
                  width: "56px",
                  height: "56px",
                  borderRadius: "56px",
                  border: "1.5px solid #fff",
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  backgroundColor: "#000",
                  opacity: isCenter ? 1 : 0,
                  transform: isCenter ? "translateY(0px)" : "translateY(20px)",
                  transition:
                    "opacity 0.7s ease, transform 0.7s cubic-bezier(0.22, 1, 0.36, 1)",
                }}
                onClick={(e) => handlePlayClick(e, i)}
              >
                <img
                  src="/musicplayer.png"
                  alt="Music"
                  style={{ width: "100%", height: "100%" }}
                />
              </Box>

              <Box
                sx={{
                  position: "absolute",
                  bottom: "0px",
                  right: "0px",
                  width: "300px",
                  height: "97px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "center",
                  pr: "20px",
                  pointerEvents: "none",
                  opacity: isCenter ? 1 : 0,
                  transform: isCenter ? "translateY(0px)" : "translateY(20px)",
                  transition:
                    "opacity 0.7s ease, transform 0.7s cubic-bezier(0.22, 1, 0.36, 1)",
                }}
              >
                <Typography
                  sx={{
                    fontFamily: "Vazirmatn",
                    fontWeight: 700,
                    fontSize: "40px",
                    color: "#fff",
                  }}
                >
                  {item.title}
                </Typography>
                <Typography
                  sx={{
                    fontFamily: "Vazirmatn",
                    fontWeight: 500,
                    fontSize: "24px",
                    color: "#C7CBD8",
                  }}
                >
                  {item.subtitle}
                </Typography>
              </Box>
            </Box>
          );
        })}
      </Box>
    </Box>
  );
};

export default MusicTrendSlider;
