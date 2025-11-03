import { Box, Typography, Button, IconButton } from "@mui/material";
import { ArrowForwardIos, ArrowBackIos } from "@mui/icons-material";
import { useRef, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";

const CategorySlider = () => {
  const swiperRef = useRef(null);
  const [isBeginning, setIsBeginning] = useState(true);
  const [isEnd, setIsEnd] = useState(false);

  const categories = [
    { name: "رپ", image: "./rap.png" },
    { name: "پاپ", image: "./pop.png" },
    { name: "سنتی", image: "./irani.png" },
    { name: "کلاسیک", image: "./classic.png" },
    { name: "جاز", image: "./jaz.png" },
  ];

  const handlePrevious = () => swiperRef.current?.slidePrev();
  const handleNext = () => swiperRef.current?.slideNext();

  return (
    <Box
      sx={{
        display: "inline-block",
        transform: "scale(1.050) translateX(-30px) translateY(-30px) ",
        transformOrigin: "top left",
      }}
    >
      <Box
        sx={{
          width: "100%",
          maxWidth: "1136px",
          height: "266px",
          display: "flex",
          flexDirection: "column",
          gap: "32px",
          direction: "rtl",
          overflow: "visible",
        }}
      >
        <Box
          sx={{
            width: "100%",
            height: "40px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <Typography
            sx={{
              fontFamily: "Vazirmatn",
              fontWeight: 600,
              fontSize: "20px",
              lineHeight: "150%",
              color: "#fff",
            }}
          >
            دسته‌بندی‌ها
          </Typography>

          <Box sx={{ display: "flex", gap: "24px", alignItems: "center" }}>
            <Box sx={{ display: "flex", gap: "8px", alignItems: "center" }}>
              <IconButton
                onClick={handlePrevious}
                disabled={isBeginning}
                sx={{
                  width: 40,
                  height: 40,
                  color: "#fff",
                  opacity: isBeginning ? 0.5 : 1,
                  "&:disabled": { opacity: 0.5 },
                }}
              >
                <ArrowForwardIos sx={{ fontSize: 20 }} />
              </IconButton>

              <IconButton
                onClick={handleNext}
                disabled={isEnd}
                sx={{
                  width: 40,
                  height: 40,
                  color: "#fff",
                  opacity: isEnd ? 0.5 : 1,
                  "&:disabled": { opacity: 0.5 },
                }}
              >
                <ArrowBackIos sx={{ fontSize: 20 }} />
              </IconButton>
            </Box>

            <Button
              sx={{
                fontFamily: "Vazirmatn",
                fontWeight: 500,
                fontSize: "16px",
                lineHeight: "150%",
                color: "gray",
                background: "transparent",
                border: "none",
                minWidth: "141px",
                height: "40px",
                px: "16px",
                textTransform: "none",
                borderRadius: "8px",
                "&:hover": { background: "rgba(255,255,255,0.1)" },
              }}
            >
              مشاهده‌ی همه
            </Button>
          </Box>
        </Box>

        <Box
          sx={{
            width: "100%",
            height: "200px",
            position: "relative",
            overflow: "visible",
            "& .swiper": {
              width: "100%",
              height: "100%",
            },
          }}
        >
          <Swiper
            onSwiper={(swiper) => {
              swiperRef.current = swiper;
              setIsBeginning(swiper.isBeginning);
              setIsEnd(swiper.isEnd);
            }}
            onSlideChange={(swiper) => {
              setIsBeginning(swiper.isBeginning);
              setIsEnd(swiper.isEnd);
            }}
            modules={[Navigation]}
            spaceBetween={16}
            slidesPerView={4}
            slidesPerGroup={1}
            style={{ direction: "rtl" }}
          >
            {categories.map((category, index) => (
              <SwiperSlide key={index}>
                <Box
                  sx={{
                    width: "272px",
                    minWidth: "272px",
                    height: "200px",
                    borderRadius: "8px",
                    overflow: "hidden",
                    position: "relative",
                  }}
                >
                  <img
                    src={category.image}
                    alt={category.name}
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      display: "block",
                    }}
                  />

                  <Box
                    sx={{
                      position: "absolute",
                      inset: 0,
                      zIndex: 2,
                      pointerEvents: "none",
                      background:
                        "linear-gradient(to top, rgba(0, 0, 0, 0.7) 0%, rgba(0, 0, 0, 0) 50%)",
                    }}
                  />

                  <Box
                    sx={{
                      position: "absolute",
                      inset: 0,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      textAlign: "center",
                      zIndex: 3,
                      px: "16px",
                    }}
                  >
                    <Typography
                      sx={{
                        fontFamily: "Vazirmatn",
                        fontWeight: 700,
                        fontSize: "24px",
                        lineHeight: "150%",
                        color: "#fff",
                        textShadow: "0 2px 8px rgba(0,0,0,0.6)",
                      }}
                    >
                      {category.name}
                    </Typography>
                  </Box>
                </Box>
              </SwiperSlide>
            ))}
          </Swiper>
        </Box>
      </Box>
    </Box>
  );
};

export default CategorySlider;
