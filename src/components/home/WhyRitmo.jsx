import { Box, Typography } from "@mui/material";

const WhyRitmo = () => {
  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "120px 156px",
        minHeight: "100vh",
        direction: "ltr",
        backgroundColor: "#0a0a0a",
        position: "relative",
      }}
    >
      <Box
        sx={{
          width: "30px",
          height: "30px",
          backgroundColor: "#4353FF",
          position: "absolute",
          top: "280px",
          left: "750px",
          borderRadius: "4px",
        }}
      />
      <Box
        sx={{
          width: "20px",
          height: "20px",
          backgroundColor: "#ED265D",
          position: "absolute",
          top: "230px",
          right: "650px",
          borderRadius: "4px",
        }}
      />
      <Box
        sx={{
          width: "18px",
          height: "18px",
          background:
            "linear-gradient(235.27deg, #4353FF 2.95%, #ED265D 94.93%)",
          position: "absolute",
          top: "200px",
          right: "730px",
          borderRadius: "4px",
        }}
      />

      <Box
        sx={{
          width: "12px",
          height: "12px",
          backgroundColor: "#4353FF",
          position: "absolute",
          top: "590px",
          left: "900px",
          borderRadius: "4px",
        }}
      />
      <Box
        sx={{
          width: "18px",
          height: "18px",
          backgroundColor: "#ED265D",
          position: "absolute",
          top: "610px",
          right: "690px",
          borderRadius: "4px",
        }}
      />
      <Box
        sx={{
          width: "30px",
          height: "30px",
          background:
            "linear-gradient(235.27deg, #4353FF 2.95%, #ED265D 94.93%)",
          position: "absolute",
          top: "530px",
          right: "740px",
          borderRadius: "4px",
        }}
      />

      <Box sx={{ position: "relative", width: "462px", height: "462px" }}>
        <Box
          sx={{
            width: "462px",
            height: "462px",
            border: "3px solid white",
            borderRadius: "16px",
            position: "absolute",
            top: "48px",
            left: "48px",
            opacity: 1,
          }}
        />

        <Box
          component="img"
          src="/2a13d7f40ad4689f119880cd69840d833718d03d(1).jpg"
          alt="Ritmo"
          sx={{
            width: "462px",
            height: "462px",
            borderRadius: "16px",
            position: "absolute",
            top: "0px",
            left: "0px",
            opacity: 1,
            objectFit: "cover",
          }}
        />
      </Box>
      <Box sx={{ width: "596px", height: "372px", gap: "56px" }}>
        <Typography
          variant="h1"
          sx={{
            fontFamily: "Vazirmatn, Tahoma, Arial, sans-serif",
            fontWeight: 700,
            fontSize: "40px",
            lineHeight: "150%",
            letterSpacing: "0%",
            color: "white",
            textAlign: "right",
            direction: "rtl",
            marginBottom: "32px",
          }}
        >
          چرا ریتمو بهترین انتخابه؟
        </Typography>

        <Box
          sx={{
            width: "596px",
            height: "256px",
            gap: "32px",
            display: "flex",
            flexDirection: "column",
          }}
        >
          <Box
            sx={{
              width: "596px",
              height: "64px",
              paddingLeft: "24px",
              gap: "10px",
              borderRadius: "4px",
              background: "#18191D59",
              backdropFilter: "blur(10px)",
              display: "flex",
              alignItems: "center",
              direction: "rtl",
            }}
          >
            <Box
              sx={{
                width: "64px",
                height: "64px",
                borderRadius: "8px",
                padding: "16px",
                background:
                  "linear-gradient(235.27deg, #4353FF 2.95%, #ED265D 94.93%)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                marginLeft: "10px",
              }}
            >
              <Box
                component="img"
                src="/music-vector.png"
                alt="Music Icon"
                sx={{ width: "32px", height: "32px" }}
              />
            </Box>
            <Typography
              sx={{
                fontFamily: "Vazirmatn, Tahoma, Arial, sans-serif",
                color: "white",
                fontSize: "16px",
                textAlign: "right",
                direction: "rtl",
              }}
            >
              پلی‌لیست‌های هوشمند و پیشنهادات دقیق بر اساس آنچه دوست داری.
            </Typography>
          </Box>

          <Box
            sx={{
              width: "596px",
              height: "64px",
              paddingLeft: "24px",
              gap: "10px",
              borderRadius: "4px",
              background: "#18191D59",
              backdropFilter: "blur(10px)",
              display: "flex",
              alignItems: "center",
              direction: "rtl",
            }}
          >
            <Box
              sx={{
                width: "64px",
                height: "64px",
                borderRadius: "8px",
                padding: "16px",
                background:
                  "linear-gradient(235.27deg, #4353FF 2.95%, #ED265D 94.93%)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                marginLeft: "10px",
              }}
            >
              <Box
                component="img"
                src="/microphone-vector.png"
                alt="Microphone Icon"
                sx={{ width: "24px", height: "33px" }}
              />
            </Box>
            <Typography
              sx={{
                fontFamily: "Vazirmatn, Tahoma, Arial, sans-serif",
                color: "white",
                fontSize: "16px",
                textAlign: "right",
                direction: "rtl",
              }}
            >
              مجموعه‌ای منحصربه‌فرد از موسیقی و پادکست‌های اختصاصی.
            </Typography>
          </Box>

          <Box
            sx={{
              width: "596px",
              height: "64px",
              paddingLeft: "24px",
              gap: "10px",
              borderRadius: "4px",
              background: "#18191D59",
              backdropFilter: "blur(10px)",
              display: "flex",
              alignItems: "center",
              direction: "rtl",
            }}
          >
            <Box
              sx={{
                width: "64px",
                height: "64px",
                borderRadius: "8px",
                padding: "16px",
                background:
                  "linear-gradient(235.27deg, #4353FF 2.95%, #ED265D 94.93%)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                marginLeft: "10px",
              }}
            >
              <Box
                component="img"
                src="/music2-vector.png"
                alt="Music2 Icon"
                sx={{ width: "32px", height: "32px" }}
              />
            </Box>
            <Typography
              sx={{
                fontFamily: "Vazirmatn, Tahoma, Arial, sans-serif",
                color: "white",
                fontSize: "16px",
                textAlign: "right",
                direction: "rtl",
              }}
            >
              طراحی مدرن با رابط کاربری ساده و بدون پیچیدگی برای لذت بیشتر.
            </Typography>
          </Box>
        </Box>
      </Box>
    </Box>
  );
};

export default WhyRitmo;
