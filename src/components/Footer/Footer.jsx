import { Box, Typography } from "@mui/material";
import FooterSection from "./FooterSection";
import FooterLink from "./FooterLink";
import FooterSocials from "./FooterSocials";
import FooterLogo from "./FooterLogo";
import { footerSections, footerSocialIcons } from "./footerData";

const Footer = () => {
  return (
    <Box
      component="footer"
      sx={{
        width: "100%",
        minWidth: "1440px",
        bgcolor: "#101010",
        color: "#fff",
        pt: "40px",
        pb: "24px",
        display: "flex",
        flexDirection: "column",
        gap: "32px",
      }}
    >
      <Box
        sx={{
          width: "100%",
          maxWidth: "1440px",
          mx: "auto",
          px: "99px",
          display: "flex",
          flexDirection: "row",
          alignItems: "flex-start",
          justifyContent: "space-between",
          direction: "ltr",
        }}
      >
        <Box
          sx={{
            width: "912px",
            height: "188px",
            display: "flex",
            justifyContent: "flex-start",
            alignItems: "flex-start",
            gap: "150px",
            direction: "rtl",
          }}
        >
          {footerSections.map(({ title, items, containerSx, listSx }) => (
            <FooterSection key={title} title={title} containerSx={containerSx} listSx={listSx}>
              {items.map((item) => (
                <FooterLink key={item.label} label={item.label} to={item.to} />
              ))}
            </FooterSection>
          ))}
        </Box>

        <Box
          sx={{
            mt: "44px",
            width: "175px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            alignItems: "flex-end",
            ml: "0",
          }}
        >
          <Box sx={{ display: "flex", flexDirection: "column", gap: "35px" }}>
            <FooterLogo />
            <FooterSocials icons={footerSocialIcons} />
          </Box>
        </Box>
      </Box>

      <Box sx={{ width: "100%", height: "1px", bgcolor: "#4D5465" }} />

      <Box
        sx={{
          paddingRight: "99px",
          paddingLeft: "99px",
          display: "flex",
          justifyContent: "center",
        }}
      >
        <Typography
          sx={{
            opacity: "0.8",
            fontFamily: "Vazirmatn",
            fontWeight: 400,
            fontSize: "14px",
            lineHeight: "150%",
            color: "#C7CBD8",
            textAlign: "center",
          }}
        >
          © تمامی حقوق متعلق به ریتمو می‌باشد
        </Typography>
      </Box>
    </Box>
  );
};

export default Footer;

