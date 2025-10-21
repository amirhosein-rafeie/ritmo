import { Box, Typography } from "@mui/material";
import { useState, useRef } from "react";

const RitmoPlusCards = () => {
  const [isPremiumClicked, setIsPremiumClicked] = useState(false);
  const cardsSectionRef = useRef(null);

  const handlePremiumClick = () => {
    setIsPremiumClicked(true);

    if (cardsSectionRef.current) {
      cardsSectionRef.current.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  const handleFreeClick = () => {
    setIsPremiumClicked(false);
  };

  const gradientConfigs = [
    {
      background: isPremiumClicked
        ? `linear-gradient(180deg, rgba(4, 4, 4, 0.441) 0%, rgba(0, 0, 0, 0.7) 100%),
           radial-gradient(82.42% 100% at 50% 0%, rgba(255, 38, 38, 0.8) 0%, rgba(0, 0, 0, 0) 100%)`
        : "linear-gradient(180deg, rgba(4, 4, 4, 0.441) 0%, rgba(0, 0, 0, 0.7) 100%)",
    },
    {
      background: isPremiumClicked
        ? `linear-gradient(180deg, rgba(4, 4, 4, 0.441) 0%, rgba(0, 0, 0, 0.7) 100%),
           radial-gradient(82.42% 100% at 50% 0%, rgba(255, 76, 0, 0.8) 0%, rgba(0, 0, 0, 0) 100%)`
        : "linear-gradient(180deg, rgba(4, 4, 4, 0.441) 0%, rgba(0, 0, 0, 0.7) 100%)",
    },
    {
      background: isPremiumClicked
        ? `linear-gradient(180deg, rgba(4, 4, 4, 0.441) 0%, rgba(0, 0, 0, 0.7) 100%),
           radial-gradient(82.42% 100% at 50% 0%, rgba(255, 167, 38, 0.8) 0%, rgba(0, 0, 0, 0) 100%)`
        : "linear-gradient(180deg, rgba(4, 4, 4, 0.441) 0%, rgba(0, 0, 0, 0.7) 100%)",
    },
    {
      background: isPremiumClicked
        ? `linear-gradient(180deg, rgba(4, 4, 4, 0.441) 0%, rgba(0, 0, 0, 0.7) 100%),
           radial-gradient(82.42% 100% at 50% 0%, rgba(0, 156, 7, 0.8) 0%, rgba(0, 0, 0, 0) 100%)`
        : "linear-gradient(180deg, rgba(4, 4, 4, 0.441) 0%, rgba(0, 0, 0, 0.7) 100%)",
    },
    {
      background: isPremiumClicked
        ? `linear-gradient(180deg, rgba(4, 4, 4, 0.441) 0%, rgba(0, 0, 0, 0.7) 100%),
           radial-gradient(82.42% 100% at 50% 0%, rgba(41, 121, 255, 0.8) 0%, rgba(0, 0, 0, 0) 100%)`
        : "linear-gradient(180deg, rgba(4, 4, 4, 0.441) 0%, rgba(0, 0, 0, 0.7) 100%)",
    },
    {
      background: isPremiumClicked
        ? `linear-gradient(180deg, rgba(4, 4, 4, 0.441) 0%, rgba(0, 0, 0, 0.7) 100%),
           radial-gradient(82.42% 100% at 50% 0%, rgba(151, 71, 255, 0.8) 0%, rgba(0, 0, 0, 0) 100%)`
        : "linear-gradient(180deg, rgba(4, 4, 4, 0.441) 0%, rgba(0, 0, 0, 0.7) 100%)",
    },
  ];

  const coloredIcons = [
    "/computer3colored.png",
    "/music2colored.png",
    "/disk1colored.png",
    "/peofile5colored.png",
    "/music4colored.png",
    "/date4colored.png",
  ];
  return (
    <Box
      sx={{
        display: "flex",
        gap: "32px",
        justifyContent: "center",
        alignItems: "center",
        flexWrap: "wrap",
        fontFamily: "Vazirmatn",
      }}
    >
      <Box
        onClick={handlePremiumClick}
        sx={{
          width: "496px",
          height: "531px",
          padding: "68px 48px 32px 48px",
          borderRadius: "16px",
          border: "1px solid #E6E8ED",
          backdropFilter: "blur(40px)",
          position: "relative",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
          cursor: "pointer",
          transition: "all 0.3s ease",
          background: `
            linear-gradient(180deg, rgba(4, 4, 4, 0.441) 0%, rgba(0, 0, 0, 0.7) 100%),
            radial-gradient(56.42% 65.61% at 37.47% 2.61%, #ED265D 0%, rgba(0, 0, 0, 0) 100%),
            radial-gradient(54.83% 55.11% at 62.86% 0%, rgba(67, 83, 255, 0.8) 0%, rgba(0, 0, 0, 0) 100%)
          `,
          "&:hover": {
            transform: "scale(1.02)",
          },
        }}
      >
        <Box
          sx={{
            position: "absolute",
            top: "-70px",
            left: "50%",
            transform: "translateX(-50%)",
            width: "160px",
            height: "160px",
          }}
        >
          <img
            src="/diamond.png"
            alt="Diamond Icon"
            style={{ width: "100%", height: "100%", objectFit: "contain" }}
          />
        </Box>

        <Box
          sx={{
            width: "400px",
            flex: 1,
            display: "flex",
            flexDirection: "column",
            justifyContent: "flex-start",
            alignItems: "center",
            gap: "24px",
            paddingBottom: "16px",
          }}
        >
          <Box sx={{ textAlign: "center" }}>
            <Typography
              sx={{ fontWeight: 700, fontSize: "45px", color: "#fff" }}
            >
              ریتمو پلاس
            </Typography>
            <Typography sx={{ fontSize: "16px", color: "#C7CBD8" }}>
              تجربه کامل موسیقی
            </Typography>
          </Box>

          <Box
            sx={{
              width: "400px",
              display: "flex",
              flexDirection: "column",
              gap: "1px",
            }}
          >
            {[
              "دسترسی به محتوای انحصاری و ویژه",
              "پخش بدون تبلیغات",
              "دانلود و گوش دادن آفلاین",
              "کیفیت پخش بالا (High Quality)",
              "امکان رد کردن نامحدود موسیقی‌ها",
              "امکان شخصی‌سازی بیشتر پلی‌لیست‌ها",
              "پشتیبانی ویژه و سریع",
            ].map((feature, i) => (
              <Typography
                key={i}
                sx={{
                  fontWeight: 400,
                  fontSize: "17px",
                  lineHeight: "180%",
                  textAlign: "right",
                  color: "#fff",
                }}
              >
                • {feature}
              </Typography>
            ))}
          </Box>

          <Box
            sx={{
              marginTop: "auto",
              display: "flex",
              gap: "16px",
              width: "400px",
              justifyContent: "center",
            }}
          >
            {[
              { text: "ماهانه ۴۰ هزار تومان" },
              { text: "سالانه ۴۰۰ هزار تومان" },
            ].map((btn, i) => (
              <Box
                key={i}
                sx={{
                  mt: "12px",
                  width: "200px",
                  height: "48px",
                  borderRadius: "8px",
                  background: "#FFFFFF",
                  boxShadow: "0px 0px 16px 0px #00000029",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  cursor: "pointer",
                  transition: "all 0.3s ease",
                  "&:hover": { opacity: 0.9 },
                }}
              >
                <Typography
                  sx={{
                    fontWeight: 500,
                    fontSize: "15px",
                    color: "#000",
                    whiteSpace: "nowrap",
                  }}
                >
                  {btn.text}
                </Typography>
              </Box>
            ))}
          </Box>
        </Box>
      </Box>

      <Box
        onClick={handleFreeClick}
        sx={{
          width: "496px",
          height: "531px",
          padding: "68px 48px 32px 48px",
          borderRadius: "16px",
          border: "1px solid #393E4B",
          background: "#18191D59",
          backdropFilter: "blur(40px)",
          position: "relative",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
          cursor: "pointer",
          transition: "all 0.3s ease",
          "&:hover": { opacity: 0.95 },
        }}
      >
        <Box
          sx={{
            position: "absolute",
            top: "-70px",
            left: "50%",
            transform: "translateX(-50%)",
            width: "160px",
            height: "160px",
          }}
        >
          <img
            src="/profile.png"
            alt="Profile Icon"
            style={{ width: "100%", height: "100%", objectFit: "contain" }}
          />
        </Box>

        <Box
          sx={{
            width: "400px",
            flex: 1,
            display: "flex",
            flexDirection: "column",
            justifyContent: "flex-start",
            alignItems: "center",
            gap: "20px",
            paddingBottom: "16px",
          }}
        >
          <Box sx={{ textAlign: "center" }}>
            <Typography
              sx={{ fontWeight: 700, fontSize: "45px", color: "#fff" }}
            >
              اکانت رایگان
            </Typography>
            <Typography sx={{ fontSize: "16px", color: "#C7CBD8" }}>
              رایگان برای همیشه
            </Typography>
          </Box>

          <Box
            sx={{
              width: "400px",
              display: "flex",
              flexDirection: "column",
              gap: "1px",
            }}
          >
            {[
              "آرشیو عمومی",
              "ساخت پلی‌لیست",
              "پخش آنلاین",
              "تبلیغات بین محتوا",
              "کیفیت معمولی",
              "دنبال کردن هنرمندان",
            ].map((feature, i) => (
              <Typography
                key={i}
                sx={{
                  fontWeight: 400,
                  fontSize: "17px",
                  lineHeight: "180%",
                  textAlign: "right",
                  color: "#fff",
                }}
              >
                • {feature}
              </Typography>
            ))}
          </Box>

          <Box
            sx={{
              marginTop: "50px",
              width: "400px",
              height: "48px",
              borderRadius: "8px",
              background: "#55596D",
              boxShadow: "0px 0px 16px 0px #00000029",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              cursor: "pointer",
              transition: "all 0.3s ease",
              "&:hover": { opacity: 0.9 },
            }}
          >
            <Typography
              sx={{ fontWeight: 300, fontSize: "16px", color: "#fff" }}
            >
              دانلود رایگان
            </Typography>
          </Box>
        </Box>
      </Box>

      <Box
        ref={cardsSectionRef}
        sx={{
          width: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "40px",
          mt: "80px",
        }}
      >
        <Typography
          sx={{
            mb: "30px",
            fontFamily: "Pelak",
            fontWeight: 700,
            fontSize: "32px",
            lineHeight: "150%",
            textAlign: "right",
            color: "#fff",
          }}
        >
          امکانات ریتمو پلاس
        </Typography>

        <Box
          sx={{
            width: "1016px",
            height: "528px",
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: "61px",
          }}
        >
          {[
            {
              title: "چنددستگاهی",
              text: "قابلیت گوش دادن به موسیقی یا پادکست روی چند دستگاه (مانند موبایل، لپ‌تاپ، و تلویزیون) به صورت همزمان.",
              icon: "/computer3.png",
            },
            {
              title: "پلی‌لیست گروهی",
              text: "امکان ایجاد و مدیریت پلی‌لیست‌های مشترک با دوستان و مشاهده تغییرات آن‌ها به صورت لحظه‌ای.",
              icon: "/music2.png",
            },
            {
              title: "ریتم اختصاصی",
              text: "ایجاد ایستگاه‌های موسیقی هوشمند که بر اساس سلیقه‌ی کاربران به صورت داینامیک بروزرسانی می‌شوند.",
              icon: "/disk1.png",
            },
            {
              title: "پروفایل پلاس",
              text: "امکان شخصی‌سازی پروفایل کاربری با نمایش سلیقه‌های موسیقی، آمار شنیدن و محبوب‌ترین آهنگ‌های در ماه.",
              icon: "/profile5.png",
            },
            {
              title: "محتوای ویژه",
              text: "دریافت پیام‌های صوتی یا ویدئویی از هنرمندان محبوب کاربران به همراه محتوای اختصاصی مانند اجراهای زنده یا پشت صحنه.",
              icon: "/music4.png",
            },
            {
              title: "تقویم ریتمو",
              text: "دسترسی به تقویم رویدادهای موسیقی (کنسرت‌ها و انتشار آثار) بر اساس هنرمندان مورد علاقه و امکان خرید بلیت مستقیم.",
              icon: "/date4.png",
            },
          ].map((feature, i) => (
            <Box
              key={i}
              sx={{
                width: "298px",
                height: "227px",
                minWidth: "298px",
                maxWidth: "298px",
                paddingTop: "56px",
                paddingRight: "32px",
                paddingLeft: "32px",
                borderRadius: "8px",
                border: "1px solid #393E4B",
                background: gradientConfigs[i].background,
                backdropFilter: "blur(40px)",
                position: "relative",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                textAlign: "center",
                transition: "all 0.5s ease",
              }}
            >
              <Box
                sx={{
                  position: "absolute",
                  top: "-35px",
                  left: "50%",
                  transform: "translateX(-50%)",
                  width: "64px",
                  height: "64px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <img
                  src={isPremiumClicked ? coloredIcons[i] : feature.icon}
                  alt={feature.title}
                  style={{
                    ...(isPremiumClicked
                      ? {
                          position: "absolute",
                          top: "-20px",
                          width: "130px",
                          height: "130px",
                          objectFit: "cover",
                          objectPosition: "center",
                          filter: "drop-shadow(0 0 6px rgba(237, 38, 93, 0.6))",
                          display: "block",
                          opacity: 1,
                          transform: "scale(1)",
                          transition: "opacity 0.5s ease, transform 0.5s ease",
                        }
                      : {
                          width: "64px",
                          height: "64px",
                          objectFit: "contain",
                          objectPosition: "center",
                          opacity: 1,
                          display: "block",
                          transform: "scale(1)",
                          transition: "opacity 0.5s ease, transform 0.5s ease",
                        }),
                  }}
                />
              </Box>

              <Box
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: "16px",
                  width: "100%",
                }}
              >
                <Typography
                  sx={{
                    fontFamily: "Pelak",
                    fontWeight: 700,
                    fontSize: "24px",
                    lineHeight: "150%",
                    textAlign: "center",
                    color: "#fff",
                    position: "relative",
                    display: "inline-block",
                    borderBottom: "1px solid #fff",
                    paddingBottom: "8px",
                    "&::before": {
                      content: '""',
                      position: "absolute",
                      width: "7px",
                      height: "7px",
                      borderRadius: "50%",
                      backgroundColor: "#fff",
                      bottom: "-4px",
                      left: 0,
                    },
                    "&::after": {
                      content: '""',
                      position: "absolute",
                      width: "7px",
                      height: "7px",
                      borderRadius: "50%",
                      backgroundColor: "#fff",
                      bottom: "-4px",
                      right: 0,
                    },
                  }}
                >
                  {feature.title}
                </Typography>
                <Typography
                  sx={{
                    fontFamily: "Vazirmatn",
                    fontWeight: 400,
                    fontSize: "12px",
                    lineHeight: "150%",
                    textAlign: "center",
                    color: "#C7CBD8",
                  }}
                >
                  {feature.text}
                </Typography>
              </Box>
            </Box>
          ))}
        </Box>
      </Box>
    </Box>
  );
};

export default RitmoPlusCards;
