import { IconButton } from "@mui/material";
import { PlayArrow, Pause } from "@mui/icons-material";

const PlaybackControls = ({ isPlaying, onTogglePlayPause }) => {
  return (
    <>
      <IconButton
        sx={{
          color: "#fff",
          padding: 0,
          minWidth: "24px",
          width: "24px",
          height: "24px",
          "&:hover": { opacity: 0.7 },
        }}
      >
        <img
          src="/repeat.png"
          alt="repeat"
          style={{ width: "24px", height: "24px" }}
        />
      </IconButton>
      <IconButton
        sx={{
          color: "#fff",
          padding: 0,
          minWidth: "32px",
          width: "32px",
          height: "32px",
          "&:hover": { opacity: 0.7 },
        }}
      >
        <img
          src="/next-arrow.png"
          alt="next"
          style={{ width: "32px", height: "32px" }}
        />
      </IconButton>
      <IconButton
        onClick={onTogglePlayPause}
        sx={{
          color: "#fff",
          padding: 0,
          minWidth: "42px",
          width: "42px",
          height: "42px",
          "&:hover": { opacity: 0.7 },
        }}
      >
        {isPlaying ? (
          <Pause sx={{ fontSize: "42px" }} />
        ) : (
          <PlayArrow sx={{ fontSize: "42px" }} />
        )}
      </IconButton>
      <IconButton
        sx={{
          color: "#fff",
          padding: 0,
          minWidth: "32px",
          width: "32px",
          height: "32px",
          "&:hover": { opacity: 0.7 },
        }}
      >
        <img
          src="/previous-arrow.png"
          alt="previous"
          style={{ width: "32px", height: "32px" }}
        />
      </IconButton>
      <IconButton
        sx={{
          color: "#fff",
          padding: 0,
          minWidth: "24px",
          width: "24px",
          height: "24px",
          "&:hover": { opacity: 0.7 },
        }}
      >
        <img
          src="/shuffle.png"
          alt="shuffle"
          style={{ width: "24px", height: "24px" }}
        />
      </IconButton>
    </>
  );
};

export default PlaybackControls;
