import { Box, Typography, Button, IconButton } from "@mui/material";
import {
  ArrowForwardIos,
  ArrowBackIos,
  AddCircleOutline,
  FavoriteBorder,
  DataSaverOn,
} from "@mui/icons-material";
import { useRef, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";

const MusicPlaylistSlider = () => {
  const swiperRef = useRef(null);
  const [isBeginning, setIsBeginning] = useState(true);
  const [isEnd, setIsEnd] = useState(false);

  const albums = [
    { name: "تولد", image: "./tavalod.jpg" },
    { name: "مدیتیشن", image: "./medi.jpg" },
    { name: "بی کلام", image: "./kalam.jpg" },
    { name: "مطالعه و کار", image: "./job.jpg" },
    { name: "رانندگی", image: "./ranande.jpg" },
    { name: "پارتی", image: "./tavalod.jpg" },
    { name: "یلدا", image: "./tavalod.jpg" },
  ];

  const handlePrevious = () => swiperRef.current?.slidePrev();
  const handleNext = () => swiperRef.current?.slideNext();

  return (
    <Box
      sx={{
        width: "1196px",
        height: "393px",
        display: "flex",
        flexDirection: "column",
        gap: "32px",
        direction: "rtl",
        overflowX: "hidden",
      }}
    >
      <Box
        sx={{
          width: "1110px",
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
          پلی لیست ها
        </Typography>

        <Box
          sx={{
            width: "245px",
            height: "40px",
            display: "flex",
            gap: "24px",
            alignItems: "center",
            ml: "-92px",
          }}
        >
          <Box
            sx={{
              width: "80px",
              height: "40px",
              display: "flex",
              gap: "8px",
              alignItems: "center",
            }}
          >
            <IconButton
              onClick={handlePrevious}
              disabled={isBeginning}
              sx={{
                width: "40px",
                height: "40px",
                padding: 0,
                color: "#fff",
                opacity: isBeginning ? 0.5 : 1,
                "&:disabled": { opacity: 0.5 },
              }}
            >
              <ArrowForwardIos sx={{ fontSize: "20px" }} />
            </IconButton>

            <IconButton
              onClick={handleNext}
              disabled={isEnd}
              sx={{
                width: "40px",
                height: "40px",
                padding: 0,
                color: "#fff",
                opacity: isEnd ? 0.5 : 1,
                "&:disabled": { opacity: 0.5 },
              }}
            >
              <ArrowBackIos sx={{ fontSize: "20px" }} />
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
              padding: 0,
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
          width: "1196px",
          height: "321px",
          position: "relative",
          overflowX: "hidden",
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
          spaceBetween={24}
          slidesPerView={5.5}
          slidesPerGroup={1}
          navigation={{
            prevEl: ".swiper-button-prev-custom",
            nextEl: ".swiper-button-next-custom",
          }}
          style={{ direction: "rtl" }}
        >
          {albums.map((album, index) => (
            <SwiperSlide key={index}>
              <Box
                sx={{
                  width: "100%",
                  height: "321px",
                  display: "flex",
                  flexDirection: "column",
                  borderRadius: "8px",
                  cursor: "default",
                  transition: "none",
                }}
              >
                <Box
                  sx={{
                    width: "205px",
                    height: "205px",
                    borderRadius: "8px",
                    overflow: "hidden",
                    position: "relative",
                    mb: 0,
                  }}
                >
                  <img
                    src={album.image}
                    alt={album.name}
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                    }}
                  />
                  {index === 0 && (
                    <Box
                      sx={{
                        position: "absolute",
                        top: "8px",
                        right: "8px",
                        width: "67px",
                        height: "24px",
                        display: "flex",
                        flexDirection: "row",
                        alignItems: "center",
                        justifyContent: "center",
                        gap: "4px",
                        px: "8px",
                        boxSizing: "border-box",
                        borderRadius: "7px",
                        background: "#3D9941",
                        opacity: 1,
                      }}
                    >
                      <DataSaverOn
                        sx={{ width: 14, height: 14, color: "#fff" }}
                      />
                      <Typography
                        sx={{
                          fontFamily: "Vazirmatn",
                          fontWeight: 700,
                          fontSize: "12px",
                          lineHeight: "21px",
                          color: "#fff",
                        }}
                      >
                        جدید
                      </Typography>
                    </Box>
                  )}
                </Box>

                <Box
                  sx={{
                    width: "100%",
                    height: "56px",
                    display: "flex",
                    flexDirection: "row",
                    alignItems: "center",
                    justifyContent: "flex-start",
                    pt: "16px",
                    pr: "8px",
                    pb: "16px",
                    pl: "8px",
                    gap: "6px",
                    opacity: 1,
                    borderBottomLeftRadius: "8px",
                    borderBottomRightRadius: "8px",
                    mt: "-10px",
                  }}
                >
                  <Box
                    sx={{
                      flex: 1,
                      height: "24px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "flex-end",
                    }}
                  >
                    <Typography
                      sx={{
                        fontFamily: "vazirmtn",
                        fontWeight: 700,
                        fontSize: "16px",
                        lineHeight: "150%",
                        letterSpacing: 0,
                        textAlign: "right",
                        color: "#fff",
                        whiteSpace: "nowrap",
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                        width: "100%",
                      }}
                    >
                      {album.name}
                    </Typography>
                  </Box>

                  <Box
                    sx={{
                      width: "60px",
                      height: "24px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "flex-start",
                      gap: "12px",
                      ml: "auto",
                      transform: "translateX(10px)",
                    }}
                  >
                    <Box
                      sx={{
                        width: "24px",
                        height: "24px",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <AddCircleOutline
                        sx={{ width: 24, height: 24, color: "#fff" }}
                      />
                    </Box>
                    <Box
                      sx={{
                        width: "24px",
                        height: "24px",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <FavoriteBorder
                        sx={{ width: 24, height: 24, color: "#fff" }}
                      />
                    </Box>
                  </Box>
                </Box>
              </Box>
            </SwiperSlide>
          ))}
        </Swiper>
      </Box>
    </Box>
  );
};

export default MusicPlaylistSlider;
