import { Box, Typography, Button, TextField, IconButton } from "@mui/material";
import { Search } from "@mui/icons-material";
import { useNavigate } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();

  const handleRitmoPlusClick = () => {
    navigate("/ritmo-plus");
  };

  return (
    <Box
      sx={{
        width: "100%",
        height: "100px",
        position: "sticky",
        top: 0,
        zIndex: 1100,
        pr: "32px",
        pl: "32px",
        gap: "32px",
        bgcolor: "#101113",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <Box
        sx={{
          width: "100%",
          maxWidth: "1136px",
          height: "48px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <Box
          sx={{
            width: "257px",
            height: "48px",
            display: "flex",
            gap: "24px",
            alignItems: "center",
            justifyContent: "flex-start",
          }}
        >
          <Button
            variant="contained"
            sx={{
              width: "111px",
              height: "48px",
              bgcolor: "#ED265D",
              borderRadius: "8px",
              fontFamily: "Vazirmatn",
              fontWeight: 500,
              fontSize: "14px",
              textTransform: "none",
              "&:hover": {
                bgcolor: "#C41E4E",
              },
            }}
          >
            موزیک
          </Button>

          <Button
            variant="outlined"
            sx={{
              width: "122px",
              height: "48px",
              border: "none",
              borderRadius: "8px",
              fontFamily: "Vazirmatn",
              fontWeight: 500,
              fontSize: "14px",
              textTransform: "none",
              color: "#9DA3B4",
              bgcolor: "transparent",
              "&:hover": {
                bgcolor: "rgba(157, 163, 180, 0.1)",
                border: "none",
              },
            }}
          >
            پادکست
          </Button>
        </Box>

        <Box
          sx={{
            width: "527px",
            height: "48px",
            position: "relative",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <TextField
            placeholder="جستجو براساس آهنگ، پادکست، آلبوم، هنرمند و پادکستر"
            variant="outlined"
            fullWidth
            sx={{
              "& .MuiOutlinedInput-root": {
                height: "48px",
                bgcolor: "#14161A",
                borderRadius: "8px",
                "& fieldset": {
                  border: "none",
                },
                "&:hover fieldset": {
                  border: "none",
                },
                "&.Mui-focused fieldset": {
                  border: "none",
                },
              },
              "& .MuiInputBase-input": {
                fontFamily: "Pelak",
                fontWeight: 500,
                fontSize: "14px",
                lineHeight: "150%",
                color: "#9DA3B4",
                textAlign: "right",
                padding: "16px 40px 16px 8px",
                "&::placeholder": {
                  color: "#9DA3B4",
                  opacity: 1,
                },
              },
            }}
          />
          <Box
            sx={{
              position: "absolute",
              right: "16px",
              top: "50%",
              transform: "translateY(-50%)",
              width: "17px",
              height: "17px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#9DA3B4",
            }}
          >
            <Search sx={{ fontSize: "17px" }} />
          </Box>
        </Box>

        <Box
          sx={{
            width: "320px",
            height: "48px",
            display: "flex",
            gap: "24px",
            alignItems: "center",
            justifyContent: "flex-end",
          }}
        >
          <IconButton
            onClick={handleRitmoPlusClick}
            sx={{
              width: "48px",
              height: "48px",
              borderRadius: "50%",
              bgcolor: "transparent",
              p: 0,
              "&:hover": {
                bgcolor: "rgba(157, 163, 180, 0.1)",
              },
            }}
          >
            <img
              src="/Ritmo Plus Icon.png"
              alt="Ritmo Plus"
              style={{
                width: "48px",
                height: "48px",
                objectFit: "contain",
                borderRadius: "50%",
              }}
            />
          </IconButton>

          <IconButton
            sx={{
              width: "48px",
              height: "48px",
              borderRadius: "50%",
              bgcolor: "transparent",
              p: 0,
              "&:hover": {
                bgcolor: "rgba(157, 163, 180, 0.1)",
              },
            }}
          >
            <img
              src="/Notification Icon.png"
              alt="Notifications"
              style={{
                width: "48px",
                height: "48px",
                objectFit: "contain",
                borderRadius: "50%",
              }}
            />
          </IconButton>

          <IconButton
            sx={{
              width: "48px",
              height: "48px",
              borderRadius: "50%",
              bgcolor: "transparent",
              p: 0,
              "&:hover": {
                bgcolor: "rgba(157, 163, 180, 0.1)",
              },
            }}
          >
            <img
              src="/Sign up Button.png"
              alt="Sign Up"
              style={{
                width: "48px",
                height: "48px",
                objectFit: "contain",
                borderRadius: "50%",
              }}
            />
          </IconButton>
        </Box>
      </Box>
    </Box>
  );
};

export default Navbar;
