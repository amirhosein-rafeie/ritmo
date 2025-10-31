import { Box } from "@mui/material";

const FooterSocials = ({ icons }) => {
  if (!icons?.length) return null;

  return (
    <Box
      sx={{
        width: "175px",
        height: "48px",
        display: "flex",
        justifyContent: "space-between",
        px: "8px",
      }}
    >
      {icons.map(({ src, alt }) => (
        <img
          key={alt}
          src={src}
          alt={alt}
          style={{ width: 20, height: 20, cursor: "pointer", display: "block" }}
        />
      ))}
    </Box>
  );
};

export default FooterSocials;

