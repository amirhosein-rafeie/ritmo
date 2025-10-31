import { Box, Typography } from "@mui/material";

const ProgressBar = ({
  duration,
  currentTime,
  progress,
  onSeek,
  formatTime,
}) => {
  return (
    <Box
      sx={{
        width: "600px",
        height: "24px",
        display: "flex",
        alignItems: "center",
        gap: "10px",
      }}
    >
      <Typography
        sx={{
          fontFamily: "Vazirmatn, sans-serif",
          fontSize: "12px",
          color: "#9DA3B4",
          minWidth: "40px",
        }}
      >
        {formatTime(duration - currentTime)}
      </Typography>
      <Box
        sx={{
          flex: 1,
          position: "relative",
          height: "12px",
          cursor: "pointer",
          display: "flex",
          alignItems: "center",
        }}
        onClick={(e) => {
          const rect = e.currentTarget.getBoundingClientRect();
          const clickX = e.clientX - rect.left;
          const percentage = Math.max(
            0,
            Math.min(100, (clickX / rect.width) * 100)
          );
          const newTime = (percentage / 100) * duration;
          onSeek(newTime);
        }}
      >
        <Box
          sx={{
            width: "100%",
            height: "4px",
            bgcolor: "rgba(255,255,255,0.2)",
            borderRadius: "20px",
            position: "relative",
          }}
        >
          <Box
            sx={{
              width: `${progress}%`,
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
            left: `${Math.max(0, Math.min(100, progress))}%`,
            width: "12px",
            height: "12px",
            borderRadius: "50%",
            bgcolor: "#ED265D",
            transform: "translate(-50%, -50%)",
            top: "50%",
            transition: "left 0.1s linear",
          }}
        />
      </Box>
      <Typography
        sx={{
          fontFamily: "Vazirmatn, sans-serif",
          fontSize: "12px",
          color: "#9DA3B4",
          minWidth: "40px",
        }}
      >
        {formatTime(currentTime)}
      </Typography>
    </Box>
  );
};

export default ProgressBar;
