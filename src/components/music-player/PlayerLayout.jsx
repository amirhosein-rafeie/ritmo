import { Box } from "@mui/material";

const PlayerLayout = ({
  left,
  playbackControls,
  progressBar,
  rightTop,
  rightBottom,
  visible = true,
}) => {
  return (
    <Box
      sx={{
        position: "fixed",
        bottom: 0,
        left: 0,
        right: 0,
        width: "100%",
        height: "128px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        paddingRight: "108px",
        paddingLeft: "108px",
        background: "rgba(255, 255, 255, 0.05)",
        backdropFilter: "blur(50px)",
        zIndex: 9999,
        transform: visible ? "translateY(0%)" : "translateY(100%)",
        transition: "transform 300ms ease",
        willChange: "transform",
        pointerEvents: visible ? "auto" : "none",
      }}
    >
      <Box
        sx={{
          width: "100%",
          height: "83px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          paddingBottom: "8px",
        }}
      >
        <Box
          sx={{
            width: "184px",
            height: "62px",
            display: "flex",
            gap: "8px",
            alignItems: "center",
          }}
        >
          {left}
        </Box>

        <Box
          sx={{
            width: "856px",
            height: "75px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            alignItems: "center",
            paddingRight: "128px",
            paddingLeft: "128px",
          }}
        >
          {playbackControls}
          {progressBar}
        </Box>

        <Box
          sx={{
            width: "184px",
            height: "65px",
            display: "flex",
            flexDirection: "column",
            gap: "18px",
            alignItems: "flex-end",
          }}
        >
          {rightTop}
          {rightBottom}
        </Box>
      </Box>
    </Box>
  );
};

export default PlayerLayout;
