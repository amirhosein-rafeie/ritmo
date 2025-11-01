import { Box, Typography } from "@mui/material";

const FeatureCard = ({ feature, coloredIcon, isPremium, background }) => {
  const iconSrc = isPremium && coloredIcon ? coloredIcon : feature.icon;

  const iconStyles = {
    objectFit: "cover",
    objectPosition: "center",
    display: "block",
    opacity: 1,
    transform: "scale(1)",
    width: isPremium ? "130px" : "64px",
    height: isPremium ? "130px" : "64px",
    filter: isPremium ? "drop-shadow(0 0 6px rgba(237, 38, 93, 0.6))" : "none",
    transition: isPremium ? "all 0.5s ease" : "none",
  };

  return (
    <Box
      sx={{
        width: "298px",
        height: "227px",
        minWidth: "298px",
        maxWidth: "298px",
        paddingTop: "56px",
        paddingX: "32px",
        borderRadius: "8px",
        border: "1px solid #393E4B",
        background,
        backdropFilter: "blur(40px)",
        position: "relative",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        textAlign: "center",
        transition: "all 0.5s ease",
        overflow: "visible",
      }}
    >
      <Box
        sx={{
          position: "absolute",
          top: isPremium ? "-50px" : "-35px",
          left: "50%",
          transform: "translateX(-50%)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          width: isPremium ? "130px" : "64px",
          height: isPremium ? "130px" : "64px",
          overflow: "visible",
        }}
      >
        <img src={iconSrc} alt={feature.title} style={iconStyles} />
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
  );
};

export default FeatureCard;
