import { Box, Typography } from "@mui/material";

const CardPremium = ({ features, pricingOptions, onClick }) => {
  return (
    <Box
      onClick={onClick}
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
        background:
          "linear-gradient(180deg, rgba(4, 4, 4, 0.441) 0%, rgba(0, 0, 0, 0.7) 100%),\n           radial-gradient(56.42% 65.61% at 37.47% 2.61%, #ED265D 0%, rgba(0, 0, 0, 0) 100%),\n           radial-gradient(54.83% 55.11% at 62.86% 0%, rgba(67, 83, 255, 0.8) 0%, rgba(0, 0, 0, 0) 100%)",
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
          <Typography sx={{ fontWeight: 700, fontSize: "45px", color: "#fff" }}>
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
          {features.map((feature) => (
            <Typography
              key={feature}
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
          {pricingOptions.map((option) => (
            <Box
              key={option.text}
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
                {option.text}
              </Typography>
            </Box>
          ))}
        </Box>
      </Box>
    </Box>
  );
};

export default CardPremium;
