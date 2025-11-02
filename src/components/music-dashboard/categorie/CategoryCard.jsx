import { Box, Typography } from "@mui/material";

const CategoryCard = ({ imageSrc = "/rap.jpg", text = "", cardIndex = 0 }) => {
  const hoverGradients = [
    "linear-gradient(180deg, rgba(0, 0, 0, 0) 0%, #D8480A 100%)",
    "linear-gradient(180deg, rgba(0, 0, 0, 0) 0%, #AB0606 100%)",
    "linear-gradient(180deg, rgba(0, 0, 0, 0) 0%, #D78401 100%)",
    "linear-gradient(180deg, rgba(0, 0, 0, 0) 0%, #007A08 100%)",
    "linear-gradient(180deg, rgba(0, 0, 0, 0) 0%, #0746CF 100%)",
    "linear-gradient(180deg, rgba(0, 0, 0, 0) 0%, #9B004E 100%)",
    "linear-gradient(180deg, rgba(0, 0, 0, 0) 0%, #0396AF 100%)",
    "linear-gradient(180deg, rgba(0, 0, 0, 0) 0%, #6415A1 100%)",
  ];

  return (
    <Box
      sx={{
        width: "272px",
        height: "576px",
        position: "relative",
        overflow: "hidden",
        cursor: "pointer",
        transition: "all 0.3s ease",
        boxSizing: "border-box",
        borderRadius: "8px",
        "&:hover": {
          transform: "scale(1.02)",
          transition: "all 0.4s ease",
          "& .linear-gradient": {
            opacity: 0,
          },
          "& .hover-gradient-slide": {
            transform: "translateY(10%)",
          },
        },
      }}
    >
      <Box
        sx={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          zIndex: 0,
        }}
      >
        <img
          src={imageSrc}
          alt="Category"
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            borderRadius: "8px",
          }}
        />
      </Box>

      <Box
        className="linear-gradient"
        sx={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          top: 0,
          background:
            "linear-gradient(0deg, #000000 0%, rgba(0, 0, 0, 0) 100%)",
          zIndex: 1,
          borderRadius: "8px",
          transition: "opacity 0.4s ease",
          opacity: 1,
        }}
      />

      <Box
        className="hover-gradient-slide"
        sx={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: "100%",
          background: hoverGradients[cardIndex] || hoverGradients[0],
          zIndex: 1.5,
          borderRadius: "8px",
          transform: "translateY(100%)",
          transition: "transform 0.4s ease",
          pointerEvents: "none",
        }}
      />

      <Box
        sx={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          top: 0,
          background:
            "radial-gradient(60.36% 60.36% at 50% 39.64%, rgba(57, 62, 75, 0.21) 0%, rgba(57, 62, 75, 0) 100%)",
          pointerEvents: "none",
          zIndex: 2,
          borderRadius: "8px",
        }}
      />

      <Typography
        sx={{
          position: "absolute",
          bottom: 0,
          left: "50%",
          transform: "translateX(-50%)",
          minWidth: "36px",
          height: "36px",
          fontFamily: "Vazirmatn",
          fontWeight: 700,
          fontSize: "24px",
          lineHeight: "150%",
          textAlign: "center",
          color: "#fff",
          zIndex: 3,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          mb: "50px",
          whiteSpace: "nowrap",
        }}
      >
        {text}
      </Typography>
    </Box>
  );
};

export default CategoryCard;
