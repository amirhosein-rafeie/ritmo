import { Box, Typography } from "@mui/material";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <Box
      component="footer"
      sx={{
        width: "100%",
        minWidth: "1440px",
        bgcolor: "#101010",
        color: "#fff",
        pt: "40px",
        pb: "24px",
        display: "flex",
        flexDirection: "column",
        gap: "32px",
      }}
    >
      <Box
        sx={{
          width: "100%",
          maxWidth: "1440px",
          mx: "auto",
          px: "99px",
          display: "flex",
          flexDirection: "row",
          alignItems: "flex-start",
          justifyContent: "space-between",

          direction: "ltr",
        }}
      >
        <Box
          sx={{
            width: "912px",
            height: "188px",
            display: "flex",
            justifyContent: "flex-start",
            alignItems: "flex-start",
            gap: "150px",

            direction: "rtl",
          }}
        >
          <Box
            sx={{
              width: "138px",
              display: "flex",
              flexDirection: "column",
              gap: "24px",
            }}
          >
            <Typography
              sx={{
                fontFamily: "Vazirmatn",
                fontWeight: 700,
                fontSize: "16px",
                lineHeight: "150%",
              }}
            >
              ریتمو
            </Typography>
            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
                gap: "16px",
                width: "105px",
                height: "101px",
                opacity: 1,
              }}
            >
              <Typography
                sx={{
                  color: "#C7CBD8",
                  fontFamily: "Vazirmatn",
                  fontWeight: 500,
                  fontSize: "15px",
                  lineHeight: "150%",
                  cursor: "pointer",
                  "&:hover": { opacity: 0.7 },
                }}
              >
                قوانین و مقررات
              </Typography>
              <Link to="/ritmo-plus" style={{ textDecoration: "none" }}>
                <Typography
                  sx={{
                    color: "#C7CBD8",
                    fontFamily: "Vazirmatn",
                    fontWeight: 500,
                    fontSize: "15px",
                    lineHeight: "150%",
                    cursor: "pointer",
                    "&:hover": { opacity: 0.7 },
                  }}
                >
                  پریمیوم
                </Typography>
              </Link>
              <Typography
                sx={{
                  color: "#C7CBD8",
                  fontFamily: "Vazirmatn",
                  fontWeight: 500,
                  fontSize: "15px",
                  lineHeight: "150%",
                  cursor: "pointer",
                  "&:hover": { opacity: 0.7 },
                }}
              >
                موقعیت شغلی
              </Typography>
            </Box>
          </Box>

          <Box
            sx={{
              width: "160px",
              display: "flex",
              flexDirection: "column",
              gap: "24px",
            }}
          >
            <Typography
              sx={{
                fontFamily: "Vazirmatn",
                fontWeight: 700,
                fontSize: "16px",
                lineHeight: "150%",
              }}
            >
              شبکه های اجتماعی
            </Typography>
            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
                gap: "16px",
                width: "160px",
                height: "101px",
                opacity: 1,
              }}
            >
              <Typography
                sx={{
                  color: "#C7CBD8",
                  fontFamily: "Vazirmatn",
                  fontWeight: 500,
                  fontSize: "15px",
                  lineHeight: "150%",
                  cursor: "pointer",
                  "&:hover": { opacity: 0.7 },
                }}
              >
                اینستاگرام
              </Typography>
              <Typography
                sx={{
                  color: "#C7CBD8",
                  fontFamily: "Vazirmatn",
                  fontWeight: 500,
                  fontSize: "15px",
                  lineHeight: "150%",
                  cursor: "pointer",
                  "&:hover": { opacity: 0.7 },
                }}
              >
                یوتوب
              </Typography>
              <Typography
                sx={{
                  color: "#C7CBD8",
                  fontFamily: "Vazirmatn",
                  fontWeight: 500,
                  fontSize: "15px",
                  lineHeight: "150%",
                  cursor: "pointer",
                  "&:hover": { opacity: 0.7 },
                }}
              >
                ایکس
              </Typography>
              <Typography
                sx={{
                  color: "#C7CBD8",
                  fontFamily: "Vazirmatn",
                  fontWeight: 500,
                  fontSize: "15px",
                  lineHeight: "150%",
                  cursor: "pointer",
                  "&:hover": { opacity: 0.7 },
                }}
              >
                تیک تاک
              </Typography>
            </Box>
          </Box>

          <Box
            sx={{
              width: "140px",
              height: "188px",
              display: "flex",
              flexDirection: "column",
              gap: "24px",
              opacity: 1,
            }}
          >
            <Typography
              sx={{
                fontFamily: "Vazirmatn",
                fontWeight: 700,
                fontSize: "16px",
                lineHeight: "150%",
              }}
            >
              دانلود
            </Typography>
            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
                gap: "16px",
                width: "140px",
                height: "101px",
                opacity: 1,
              }}
            >
              <Typography
                sx={{
                  color: "#C7CBD8",
                  fontFamily: "Vazirmatn",
                  fontWeight: 500,
                  fontSize: "15px",
                  lineHeight: "150%",
                  cursor: "pointer",
                  "&:hover": { opacity: 0.7 },
                }}
              >
                دانلود برای مک
              </Typography>
              <Typography
                sx={{
                  color: "#C7CBD8",
                  fontFamily: "Vazirmatn",
                  fontWeight: 500,
                  fontSize: "15px",
                  lineHeight: "150%",
                  cursor: "pointer",
                  "&:hover": { opacity: 0.7 },
                }}
              >
                دانلود برای ویندوز
              </Typography>
              <Typography
                sx={{
                  color: "#C7CBD8",
                  fontFamily: "Vazirmatn",
                  fontWeight: 500,
                  fontSize: "15px",
                  lineHeight: "150%",
                  cursor: "pointer",
                  "&:hover": { opacity: 0.7 },
                }}
              >
                دانلود برای ios
              </Typography>
              <Typography
                sx={{
                  color: "#C7CBD8",
                  fontFamily: "Vazirmatn",
                  fontWeight: 500,
                  fontSize: "15px",
                  lineHeight: "150%",
                  cursor: "pointer",
                  "&:hover": { opacity: 0.7 },
                }}
              >
                دانلود برای اندروید
              </Typography>
            </Box>
          </Box>

          <Box
            sx={{
              width: "138px",
              display: "flex",
              flexDirection: "column",
              gap: "24px",
            }}
          >
            <Typography
              sx={{
                fontFamily: "Vazirmatn",
                fontWeight: 700,
                fontSize: "16px",
                lineHeight: "150%",
              }}
            >
              پشتیبانی
            </Typography>
            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
                gap: "16px",
                width: "105px",
                height: "101px",
                opacity: 1,
              }}
            >
              <Typography
                sx={{
                  color: "#C7CBD8",
                  fontFamily: "Vazirmatn",
                  fontWeight: 500,
                  fontSize: "15px",
                  lineHeight: "150%",
                  cursor: "pointer",
                  "&:hover": { opacity: 0.7 },
                }}
              >
                پشتیبانی
              </Typography>
              <Typography
                sx={{
                  color: "#C7CBD8",
                  fontFamily: "Vazirmatn",
                  fontWeight: 500,
                  fontSize: "15px",
                  lineHeight: "150%",
                  cursor: "pointer",
                  "&:hover": { opacity: 0.7 },
                }}
              >
                تبلیغات
              </Typography>
              <Typography
                sx={{
                  color: "#C7CBD8",
                  fontFamily: "Vazirmatn",
                  fontWeight: 500,
                  fontSize: "15px",
                  lineHeight: "150%",
                  cursor: "pointer",
                  "&:hover": { opacity: 0.7 },
                }}
              >
                تماس با ما
              </Typography>
              <Typography
                sx={{
                  color: "#C7CBD8",
                  fontFamily: "Vazirmatn",
                  fontWeight: 500,
                  fontSize: "15px",
                  lineHeight: "150%",
                  cursor: "pointer",
                  "&:hover": { opacity: 0.7 },
                }}
              >
                سوالات متداول
              </Typography>
            </Box>
          </Box>
        </Box>

        <Box
          sx={{
            mt: "44px",
            width: "175px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            alignItems: "flex-end",
            ml: "0",
          }}
        >
          <Box sx={{ display: "flex", flexDirection: "column", gap: "35px" }}>
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: "16px",
                justifyContent: "flex-end",
              }}
            >
              <img
                src="/logo.png"
                alt="Ritmo Logo"
                style={{ width: 66, height: 48, display: "block" }}
              />
              <img
                src="/logoname.png"
                alt="Ritmo Name"
                style={{ width: 95, height: 20, display: "block" }}
              />
            </Box>

            <Box
              sx={{
                width: "175px",
                height: "48px",
                display: "flex",
                justifyContent: "space-between",
                px: "8px",
              }}
            >
              <img
                src="/facebook.png"
                alt="Facebook"
                style={{ width: 20, height: 20, cursor: "pointer" }}
              />
              <img
                src="/instagram.png"
                alt="Instagram"
                style={{ width: 20, height: 20, cursor: "pointer" }}
              />
              <img
                src="/ticktock.png"
                alt="TikTok"
                style={{ width: 20, height: 20, cursor: "pointer" }}
              />
              <img
                src="/x.png"
                alt="X (Twitter)"
                style={{ width: 20, height: 20, cursor: "pointer" }}
              />
            </Box>
          </Box>
        </Box>
      </Box>

      <Box sx={{ width: "100%", height: "1px", bgcolor: "#4D5465" }} />

      <Box
        sx={{
          paddingRight: "99px",
          paddingLeft: "99px",
          display: "flex",
          justifyContent: "center",
        }}
      >
        <Typography
          sx={{
            opacity: "0.8",
            fontFamily: "Vazirmatn",
            fontWeight: 400,
            fontSize: "14px",
            lineHeight: "150%",
            color: "#C7CBD8",
            textAlign: "center",
          }}
        >
          © تمامی حقوق متعلق به ریتمو می‌باشد
        </Typography>
      </Box>
    </Box>
  );
};

export default Footer;
