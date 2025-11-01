import { Box, Typography } from "@mui/material";
import FeatureCard from "./FeatureCard";
import { getFeatureBackground } from "./gradients";

const FeatureGrid = ({ features, coloredIcons, isPremium, sectionRef }) => {
  return (
    <Box
      ref={sectionRef}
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
          overflow: "visible",
        }}
      >
        {features.map((feature, index) => (
          <FeatureCard
            key={feature.title}
            feature={feature}
            coloredIcon={coloredIcons[index]}
            isPremium={isPremium}
            background={getFeatureBackground(isPremium, index)}
            index={index}
          />
        ))}
      </Box>
    </Box>
  );
};

export default FeatureGrid;
