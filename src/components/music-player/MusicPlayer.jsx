import { Box, Typography, IconButton } from "@mui/material";
import { useEffect, useRef, useState } from "react";
import { Close } from "@mui/icons-material";
import useConvertToPersian from "../../utils/hooks/useConvertToPersian";
import { useMusicPlayer } from "../../utils/hooks/useMusicPlayer";
import PlayerLayout from "./PlayerLayout";
import TrackInfo from "./TrackInfo";
import PlaybackControls from "./PlaybackControls";
import ProgressBar from "./ProgressBar";
import VolumeControl from "./VolumeControl";
import ShortcutsModal from "./ShortcutsModal";
import AddToPlaylistDialog from "./AddToPlaylistDialog";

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
  const [addDialogOpen, setAddDialogOpen] = useState(false);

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
          audio.play().catch(() => {});
          audio.removeEventListener("canplay", handleCanPlay);
        };
        audio.addEventListener("canplay", handleCanPlay);

        const timeoutId = setTimeout(() => {
          if (audio && isPlaying) {
            audio.play().catch(() => {});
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
        audioRef.current.play().catch(() => {});
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, currentTrack]);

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

  useEffect(() => {
    if (!isVisible && audioRef.current) {
      audioRef.current.pause();
      if (isPlaying) {
        togglePlayPause();
      }
    }
  }, [isVisible, isPlaying, togglePlayPause]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      const target = e.target;
      const tag = target && target.tagName ? target.tagName.toLowerCase() : "";
      if (tag === "input" || tag === "textarea" || target.isContentEditable)
        return;

      if (e.code === "Space" || e.key === " ") {
        e.preventDefault();
        togglePlayPause();
      }
      if (e.key === "c" || e.key === "C") {
        e.preventDefault();
        hidePlayer();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [togglePlayPause, hidePlayer]);

  if (!currentTrack) return null;

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    const persianMins = convertToPersian(mins);
    const persianSecs = convertToPersian(secs);
    return `${persianMins}:${persianSecs}`;
  };
  const progress = duration > 0 ? (currentTime / duration) * 100 : 0;
  const handleSeek = (newTime) => {
    if (audioRef.current) {
      audioRef.current.currentTime = newTime;
    }
    setCurrentTime(newTime);
  };

  return (
    <>
      <PlayerLayout
        visible={isVisible}
        left={
          <TrackInfo
            image={currentTrack.image}
            title={currentTrack.title}
            subtitle={currentTrack.subtitle}
          />
        }
        playbackControls={
          <Box
            sx={{
              width: "226px",
              height: "42px",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <PlaybackControls
              isPlaying={isPlaying}
              onTogglePlayPause={togglePlayPause}
            />
          </Box>
        }
        progressBar={
          <ProgressBar
            duration={duration}
            currentTime={currentTime}
            progress={progress}
            onSeek={handleSeek}
            formatTime={formatTime}
          />
        }
        rightTop={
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
              onClick={() => setAddDialogOpen(true)}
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
        }
        rightBottom={
          <VolumeControl volume={volume} onChangeVolume={setVolume} />
        }
      />
      <audio
        style={{ display: "none" }}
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
      <ShortcutsModal
        open={showShortcutsTip}
        onClose={() => setShowShortcutsTip(false)}
      />
      <AddToPlaylistDialog
        open={addDialogOpen}
        onClose={() => setAddDialogOpen(false)}
        track={currentTrack}
      />
    </>
  );
};

export default MusicPlayer;
