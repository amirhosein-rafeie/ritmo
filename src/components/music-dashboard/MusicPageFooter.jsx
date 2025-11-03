import { Box, Typography } from "@mui/material";

const MusicPageFooter = () => {
  const links = [
    "پریمیوم",
    "تبلیغات",
    "قوانین و مقررات",
    "فرصت های شغلی",
    "تماس با ما",
  ];

  return (
    <Box sx={{ width: '100%', bgcolor: '#0D0D0E', direction: 'rtl' }}>
      <Box sx={{ width: 1200, mx: 'auto', height: 109, px: '48px', py: '32px', display: 'flex', flexDirection: 'column', gap: '24px' }}>
        <Box sx={{ width: 1104, height: 0, borderTop: '2px solid #55596D' }} />

        <Box sx={{ width: 1104, height: 21, display: 'flex', alignItems: 'center', justifyContent: 'space-between', mt: '-4px' }}>
          <Box sx={{ width: 541, height: 21, display: 'flex', alignItems: 'center', gap: '15px', px: '16px', flexWrap: 'nowrap', overflow: 'hidden' }}>
          {links.map((text, index) => (
            <Box key={text} sx={{ display: "flex", alignItems: "center", gap: "15px" }}>
              <Typography
                sx={{
                  fontFamily: "Pelak, Vazirmatn, sans-serif",
                  fontWeight: 400,
                  fontSize: "14px",
                  lineHeight: "150%",
                  letterSpacing: 0,
                  color: "#FFFFFF",
                  textAlign: "center",
                  whiteSpace: "nowrap",
                }}
              >
                {text}
              </Typography>
              {index < links.length - 1 && (
                <Typography
                  component="span"
                  sx={{
                    color: "#FFFFFF",
                    opacity: 0.6,
                    userSelect: "none",
                    display: "inline-block",
                    lineHeight: 1,
                    transform: "translateY(3px)",
                  }}
                >
                  •
                </Typography>
              )}
            </Box>
          ))}
          </Box>

          <Typography sx={{ width: 245, height: 21, fontFamily: 'Pelak, Vazirmatn, sans-serif', fontWeight: 400, fontSize: '14px', lineHeight: '150%', letterSpacing: 0, color: '#9DA3B4', textAlign: 'right', whiteSpace: 'nowrap', ml: '-25px' }}>
          © تمامی حقوق متعلق به ریتمو می‌باشد.
          </Typography>
        </Box>
      </Box>
    </Box>
  );
};

export default MusicPageFooter;


