import { Box, Typography, IconButton, Modal, Paper } from "@mui/material";
import { Close, SpaceBar } from "@mui/icons-material";

const ShortcutsModal = ({ open, onClose }) => {
  return (
    <Modal
      open={open}
      onClose={onClose}
      sx={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        outline: "none",
        "&:focus": { outline: "none" },
      }}
    >
      <Paper
        sx={{
          width: "90%",
          maxWidth: "500px",
          bgcolor: "#1a1a1a",
          borderRadius: "5px",
          padding: "24px",
          boxShadow: "0px 8px 32px rgba(0, 0, 0, 0.5)",
          border: "none",
          outline: "none",
          display: "flex",
          flexDirection: "column",
          gap: "20px",
          direction: "rtl",
        }}
        tabIndex={-1}
      >
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <Typography
            sx={{
              fontFamily: "Vazirmatn, sans-serif",
              fontWeight: 700,
              fontSize: "20px",
              color: "#fff",
            }}
          >
            میانبر های موزیک
          </Typography>
          <IconButton
            onClick={onClose}
            sx={{
              color: "#9DA3B4",
              width: "35px",
              height: "35px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              "&:hover": { color: "#fff" },
            }}
          >
            <Close sx={{ fontSize: "22px" }} />
          </IconButton>
        </Box>

        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            gap: "20px",
          }}
        >
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: "14px",
              padding: "14px",
              bgcolor: "rgba(255, 255, 255, 0.05)",
              borderRadius: "6px",
            }}
          >
            <Box
              sx={{
                minWidth: "60px",
                height: "40px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                bgcolor: "rgba(255, 255, 255, 0.08)",
                borderRadius: "4px",
              }}
            >
              <SpaceBar sx={{ fontSize: "40px", color: "#ED265D" }} />
            </Box>
            <Typography
              sx={{
                fontFamily: "Vazirmatn, sans-serif",
                fontWeight: 500,
                fontSize: "15px",
                color: "#C7CBD8",
                flex: 1,
              }}
            >
              توقف و پخش موزیک
            </Typography>
          </Box>

          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: "14px",
              padding: "14px",
              bgcolor: "rgba(255, 255, 255, 0.05)",
              borderRadius: "6px",
            }}
          >
            <Box
              sx={{
                minWidth: "60px",
                height: "40px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                bgcolor: "rgba(255, 255, 255, 0.08)",
                borderRadius: "4px",
              }}
            >
              <Typography
                sx={{
                  mt: "5px",
                  fontSize: "25px",
                  fontWeight: 700,
                  color: "#ED265D",
                }}
              >
                C
              </Typography>
            </Box>
            <Typography
              sx={{
                fontFamily: "Vazirmatn, sans-serif",
                fontWeight: 500,
                fontSize: "15px",
                color: "#C7CBD8",
                flex: 1,
              }}
            >
              بستن پخش‌کننده موزیک
            </Typography>
          </Box>
        </Box>

        <Box
          sx={{
            display: "flex",
            justifyContent: "flex-end",
            marginTop: "8px",
          }}
        >
          <IconButton
            onClick={onClose}
            sx={{
              bgcolor: "#ED265D",
              color: "#fff",
              fontFamily: "Vazirmatn, sans-serif",
              fontWeight: 600,
              fontSize: "13px",
              padding: "8px 18px",
              borderRadius: "6px",
              "&:hover": {
                bgcolor: "#c91e50",
              },
            }}
          >
            متوجه شدم
          </IconButton>
        </Box>
      </Paper>
    </Modal>
  );
};

export default ShortcutsModal;
