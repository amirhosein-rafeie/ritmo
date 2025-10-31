import { Typography } from "@mui/material";
import { Link } from "react-router-dom";

const linkStyles = {
  color: "#C7CBD8",
  fontFamily: "Vazirmatn",
  fontWeight: 500,
  fontSize: "15px",
  lineHeight: "150%",
  cursor: "pointer",
  "&:hover": { opacity: 0.7 },
};

const FooterLink = ({ label, to, sx }) => {
  if (to) {
    return (
      <Link to={to} style={{ textDecoration: "none" }}>
        <Typography sx={{ ...linkStyles, ...sx }}>{label}</Typography>
      </Link>
    );
  }

  return <Typography sx={{ ...linkStyles, ...sx }}>{label}</Typography>;
};

export default FooterLink;

