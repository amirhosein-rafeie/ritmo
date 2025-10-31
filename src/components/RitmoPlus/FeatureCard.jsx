import { Box, Typography } from "@mui/material";

const FeatureCard = ({ feature, coloredIcon, isPremium, background }) => {
  const iconSrc = isPremium && coloredIcon ? coloredIcon : feature.icon;
  const premiumIconStyles = {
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
  };

  const defaultIconStyles = {
    width: "64px",
    height: "64px",
    objectFit: "contain",
    objectPosition: "center",
    opacity: 1,
    display: "block",
    transform: "scale(1)",
    transition: "opacity 0.5s ease, transform 0.5s ease",
  };

  return (
    <Box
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
        background,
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
          src={iconSrc}
          alt={feature.title}
          style={isPremium ? premiumIconStyles : defaultIconStyles}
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
  );
};

export default FeatureCard;
