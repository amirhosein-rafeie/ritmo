import { Box, Typography } from "@mui/material";

const TrackInfo = ({ image, title, subtitle }) => {
  return (
    <>
      <Box sx={{ width: "74px", height: "62px" }}>
        <img
          src={image}
          alt={title}
          style={{
            width: "56px",
            height: "56px",
            borderRadius: "6px",
            objectFit: "cover",
          }}
        />
      </Box>
      <Box
        sx={{
          mb: "25px",
          width: "74px",
          height: "30px",
          display: "flex",
          flexDirection: "column",
          gap: "4px",
          alignItems: "flex-start",
        }}
      >
        <Typography
          sx={{
            fontFamily: "Vazirmatn, sans-serif",
            fontWeight: 700,
            fontSize: "20px",
            lineHeight: "150%",
            textAlign: "left",
            color: "#fff",
          }}
        >
          {title}
        </Typography>
        <Typography
          sx={{
            fontFamily: "Vazirmatn, sans-serif",
            fontWeight: 500,
            fontSize: "16px",
            lineHeight: "150%",
            textAlign: "left",
            color: "#9DA3B4",
          }}
        >
          {subtitle}
        </Typography>
      </Box>
    </>
  );
};

export default TrackInfo;
