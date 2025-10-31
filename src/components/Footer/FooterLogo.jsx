import { Box } from "@mui/material";

const FooterLogo = ({ logoSrc = "/logo.png", nameSrc = "/logoname.png" }) => {
  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        gap: "16px",
        justifyContent: "flex-end",
      }}
    >
      <img src={logoSrc} alt="Ritmo Logo" style={{ width: 66, height: 48, display: "block" }} />
      <img src={nameSrc} alt="Ritmo Name" style={{ width: 95, height: 20, display: "block" }} />
    </Box>
  );
};

export default FooterLogo;

