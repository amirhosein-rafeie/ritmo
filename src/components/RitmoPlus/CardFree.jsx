import { Box, Typography } from "@mui/material";

const CardFree = ({ features, onClick }) => {
  return (
    <Box
      onClick={onClick}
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
          <Typography sx={{ fontWeight: 700, fontSize: "45px", color: "#fff" }}>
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
          <Typography sx={{ fontWeight: 300, fontSize: "16px", color: "#fff" }}>
            دانلود رایگان
          </Typography>
        </Box>
      </Box>
    </Box>
  );
};

export default CardFree;
