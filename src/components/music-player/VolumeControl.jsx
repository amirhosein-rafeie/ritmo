import { Box, IconButton } from "@mui/material";

const VolumeControl = ({ volume, onChangeVolume }) => {
  return (
    <Box
      sx={{
        width: "184px",
        height: "21px",
        display: "flex",
        gap: "8px",
        alignItems: "center",
      }}
    >
      <Box
        sx={{
          width: "142px",
          height: "12px",
          position: "relative",
          cursor: "pointer",
        }}
        onClick={(e) => {
          const rect = e.currentTarget.getBoundingClientRect();
          const clickX = e.clientX - rect.left;
          const percentage = Math.max(
            0,
            Math.min(100, (clickX / rect.width) * 100)
          );
          onChangeVolume(percentage);
        }}
      >
        <Box
          sx={{
            width: "100%",
            height: "4px",
            bgcolor: "rgba(255,255,255,0.2)",
            borderRadius: "20px",

            position: "relative",
            top: "4px",
          }}
        >
          <Box
            sx={{
              width: `${volume}%`,
              height: "100%",
              bgcolor: "#ED265D",
              borderRadius: "20px",
              position: "absolute",
              top: 0,
              left: 0,
              transition: "width 0.1s linear",
            }}
          />
        </Box>
        <Box
          sx={{
            position: "absolute",
            left: `${Math.max(0, Math.min(100, volume))}%`,
            width: "12px",
            height: "12px",
            borderRadius: "50%",
            bgcolor: "#ED265D",
            transform: "translate(-50%, -50%)",
            top: "6px",
            transition: "left 0.1s linear",
          }}
        />
      </Box>
      <IconButton
        sx={{
          color: "#fff",
          width: "30px",
          height: "30px",
          padding: 0,
          minWidth: "30px",
          "&:hover": { opacity: 0.7 },
        }}
      >
        <img
          src="/Volume.png"
          alt="volume"
          style={{ width: "30px", height: "30px" }}
        />
      </IconButton>
    </Box>
  );
};

export default VolumeControl;
