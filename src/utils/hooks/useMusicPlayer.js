import { useSelector, useDispatch } from 'react-redux';
import {
  playTrack,
  togglePlayPause,
  stopTrack,
  setCurrentTime,
  setDuration,
  setVolume,
} from '../../store/musicPlayerSlice';

export const useMusicPlayer = () => {
  const dispatch = useDispatch();
  const musicPlayer = useSelector((state) => state.musicPlayer);

  return {
    ...musicPlayer,
    playTrack: (track) => dispatch(playTrack(track)),
    togglePlayPause: () => dispatch(togglePlayPause()),
    stopTrack: () => dispatch(stopTrack()),
    setCurrentTime: (time) => dispatch(setCurrentTime(time)),
    setDuration: (duration) => dispatch(setDuration(duration)),
    setVolume: (volume) => dispatch(setVolume(volume)),
  };
};
