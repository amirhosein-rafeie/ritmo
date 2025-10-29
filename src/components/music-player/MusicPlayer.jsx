import { Box, Typography, IconButton, Modal, Paper } from "@mui/material";
import { useEffect, useRef, useState } from "react";
import {
  PlayArrow,
  Pause,
  Close,
  SpaceBar,
  ArrowDownward,
} from "@mui/icons-material";
import useConvertToPersian from "../../utils/hooks/useConvertToPersian";
import { useMusicPlayer } from "../../utils/hooks/useMusicPlayer";

const MusicPlayer = () => {
  const convertToPersian = useConvertToPersian();
  const {
    currentTrack,
    isPlaying,
    currentTime,
    duration,
    volume,
    isVisible,
    togglePlayPause,
    hidePlayer,
    setCurrentTime,
    setDuration,
    setVolume,
  } = useMusicPlayer();

  const audioRef = useRef(null);
  const [previousTrack, setPreviousTrack] = useState(null);
  const [showShortcutsTip, setShowShortcutsTip] = useState(false);
  const [hasPlayedOnce, setHasPlayedOnce] = useState(false);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume / 100;
    }
  }, [volume]);

  useEffect(() => {
    if (audioRef.current && currentTrack) {
      const audio = audioRef.current;

      const isNewTrack =
        !previousTrack ||
        previousTrack.audio !== currentTrack.audio ||
        previousTrack.title !== currentTrack.title;

      if (isNewTrack) {
        audio.src = currentTrack.audio;
        audio.load();
        setPreviousTrack(currentTrack);
      }

      if (isPlaying) {
        if (!hasPlayedOnce) {
          setShowShortcutsTip(true);
          setHasPlayedOnce(true);
        }

        const handleCanPlay = () => {
          audio.play().catch((err) => console.log("Play failed:", err));
          audio.removeEventListener("canplay", handleCanPlay);
        };
        audio.addEventListener("canplay", handleCanPlay);

        const timeoutId = setTimeout(() => {
          if (audio && isPlaying) {
            audio.play().catch((err) => console.log("Play failed:", err));
          }
        }, 100);

        return () => {
          audio.removeEventListener("canplay", handleCanPlay);
          clearTimeout(timeoutId);
        };
      }
    }
  }, [currentTrack, isPlaying, previousTrack, hasPlayedOnce]);

  useEffect(() => {
    if (audioRef.current && currentTrack) {
      if (isPlaying) {
        audioRef.current
          .play()
          .catch((err) => console.log("Play failed:", err));
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, currentTrack]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      const target = e.target;
      const isTyping =
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.isContentEditable === true);
      if (isTyping) return;

      if (e.code === "Space" || e.key === " ") {
        e.preventDefault();
        if (currentTrack) {
          togglePlayPause();
        }
      } else if (e.code === "ArrowDown") {
        e.preventDefault();
        hidePlayer();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [currentTrack, togglePlayPause, hidePlayer]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const updateTime = () => {
      setCurrentTime(audio.currentTime);
    };

    const updateDuration = () => {
      setDuration(audio.duration);
    };

    const handleLoadedMetadata = () => {
      setDuration(audio.duration);
    };

    audio.addEventListener("timeupdate", updateTime);
    audio.addEventListener("loadedmetadata", handleLoadedMetadata);
    audio.addEventListener("durationchange", updateDuration);

    return () => {
      audio.removeEventListener("timeupdate", updateTime);
      audio.removeEventListener("loadedmetadata", handleLoadedMetadata);
      audio.removeEventListener("durationchange", updateDuration);
    };
  }, [currentTrack, setCurrentTime, setDuration]);

  if (!currentTrack || !isVisible) return null;

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    const persianMins = convertToPersian(mins);
    const persianSecs = convertToPersian(secs);
    return `${persianMins}:${persianSecs}`;
  };
  const progress = duration > 0 ? (currentTime / duration) * 100 : 0;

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
          <Box sx={{ width: "74px", height: "62px" }}>
            <img
              src={currentTrack.image}
              alt={currentTrack.title}
              style={{
                width: "56px",
                height: "56px",
                borderRadius: "6px",
                objectFit: "cover",
              }}
            />
          </Box>
          <Box
            sx={{
              mb: "25px",
              width: "74px",
              height: "30px",
              display: "flex",
              flexDirection: "column",
              gap: "4px",
              alignItems: "flex-start",
            }}
          >
            <Typography
              sx={{
                fontFamily: "Vazirmatn, sans-serif",
                fontWeight: 700,
                fontSize: "20px",
                lineHeight: "150%",
                textAlign: "left",
                color: "#fff",
              }}
            >
              {currentTrack.title}
            </Typography>
            <Typography
              sx={{
                fontFamily: "Vazirmatn, sans-serif",
                fontWeight: 500,
                fontSize: "16px",
                lineHeight: "150%",
                textAlign: "left",
                color: "#9DA3B4",
              }}
            >
              {currentTrack.subtitle}
            </Typography>
          </Box>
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
          <Box
            sx={{
              width: "226px",
              height: "42px",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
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
              onClick={togglePlayPause}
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
          </Box>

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
                if (audioRef.current && duration > 0) {
                  const newTime = (percentage / 100) * duration;
                  audioRef.current.currentTime = newTime;
                  setCurrentTime(newTime);
                }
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
          <Box
            sx={{
              width: "184px",
              height: "24px",
              display: "flex",
              gap: "18px",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <IconButton
              sx={{
                color: "#fff",
                padding: 0,
                minWidth: "30px",
                width: "30px",
                height: "30px",
                "&:hover": { opacity: 0.7 },
              }}
            >
              <img
                src="/heart.png"
                alt="heart"
                style={{ width: "22px", height: "22px" }}
              />
            </IconButton>
            <IconButton
              sx={{
                color: "#fff",
                padding: 0,
                minWidth: "30px",
                width: "30px",
                height: "30px",
                "&:hover": { opacity: 0.7 },
              }}
            >
              <img
                src="/share.png"
                alt="share"
                style={{ width: "22px", height: "22px" }}
              />
            </IconButton>
            <IconButton
              sx={{
                color: "#fff",
                padding: 0,
                minWidth: "30px",
                width: "30px",
                height: "30px",
                "&:hover": { opacity: 0.7 },
              }}
            >
              <img
                src="/queue.png"
                alt="queue"
                style={{ width: "22px", height: "22px" }}
              />
            </IconButton>
            <IconButton
              sx={{
                color: "#fff",
                padding: 0,
                minWidth: "30px",
                width: "30px",
                height: "30px",
                "&:hover": { opacity: 0.7 },
              }}
            >
              <img
                src="/maximize.png"
                alt="maximize"
                style={{ width: "22px", height: "22px" }}
              />
            </IconButton>
            <IconButton
              onClick={hidePlayer}
              aria-label="close player"
              sx={{
                color: "#fff",
                padding: 0,
                minWidth: "30px",
                width: "30px",
                height: "30px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                "&:hover": { opacity: 0.6 },
              }}
            >
              <Close sx={{ fontSize: "22px" }} />
            </IconButton>
          </Box>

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
                setVolume(percentage);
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
        </Box>
      </Box>
      <audio
        ref={audioRef}
        onLoadedMetadata={() => {
          if (audioRef.current) {
            setDuration(audioRef.current.duration);
          }
        }}
        onTimeUpdate={() => {
          if (audioRef.current) {
            setCurrentTime(audioRef.current.currentTime);
          }
        }}
      />

      <Modal
        open={showShortcutsTip}
        onClose={() => setShowShortcutsTip(false)}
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
              onClick={() => setShowShortcutsTip(false)}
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
                <SpaceBar sx={{ fontSize: "26px", color: "#ED265D" }} />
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
                <ArrowDownward sx={{ fontSize: "26px", color: "#ED265D" }} />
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
                بستن پخش‌ کننده موزیک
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
              onClick={() => setShowShortcutsTip(false)}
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
    </Box>
  );
};

export default MusicPlayer;
