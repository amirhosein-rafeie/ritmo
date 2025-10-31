import { Box, Typography } from "@mui/material";

const FooterSection = ({ title, children, containerSx = {}, listSx = {} }) => {
  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        gap: "24px",
        ...containerSx,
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
        {title}
      </Typography>
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          gap: "16px",
          opacity: 1,
          ...listSx,
        }}
      >
        {children}
      </Box>
    </Box>
  );
};

export default FooterSection;

